import { BASE_WORKER_SHARE, FERT_MAX } from '../constants'
import {
  AGE_BANDS,
  RETIREMENT_BAND,
  WORKING_BANDS,
  WORKING_CLASS_IDS,
  type CountryParams,
  type DemographyState,
} from './schema'
import { vitalRates } from '../pipeline/demography'

/** The standard 1946 pyramid for a 27.5M mid-poor country: young and broad
 * (35% under 15), thinning fast past 60. Bands sum to 27.5M; 60+ sums to
 * 3.0 (the standard retiree class). */
/* eslint-disable @typescript-eslint/no-magic-numbers -- authored
   reference-country data, like the baseline sector vectors in init.ts. */
const PYRAMID_1946 = [
  3.6, 3.2, 2.8, // 0–14
  2.45, 2.2, 1.95, 1.75, 1.55, 1.4, 1.3, 1.2, 1.1, // 15–59
  1.05, 0.85, 0.6, 0.35, 0.15, // 60+
]
/* eslint-enable @typescript-eslint/no-magic-numbers */

/** Synthesize a 1946-shaped pyramid consistent with class sizes: the
 * standard shape, rescaled so the non-retired bands sum to the working
 * classes and the 60+ bands to the retiree class. Also the lenient path for
 * older saves whose params carry no pyramid. */
export function synthPyramid(cohortSizes: CountryParams['cohortSizes']): number[] {
  const retired = cohortSizes.retirees
  const nonRetired =
    cohortSizes.rural_workers +
    cohortSizes.urban_workers +
    cohortSizes.professionals +
    cohortSizes.business_owners
  const baseNonRetired = PYRAMID_1946.slice(0, RETIREMENT_BAND).reduce((a, b) => a + b, 0)
  const baseRetired = PYRAMID_1946.slice(RETIREMENT_BAND).reduce((a, b) => a + b, 0)
  return PYRAMID_1946.map((n, i) =>
    i < RETIREMENT_BAND ? (n * nonRetired) / baseNonRetired : (n * retired) / baseRetired,
  )
}

export function initialDemography(params: CountryParams): DemographyState {
  const pyramid =
    params.pyramid && params.pyramid.length === AGE_BANDS
      ? [...params.pyramid]
      : synthPyramid(params.cohortSizes)
  const nonRetired = pyramid.slice(0, RETIREMENT_BAND).reduce((a, b) => a + b, 0)
  const workingAge = pyramid
    .slice(WORKING_BANDS[0], WORKING_BANDS[1] + 1)
    .reduce((a, b) => a + b, 0)
  const classTotal = WORKING_CLASS_IDS.reduce((s, id) => s + params.cohortSizes[id], 0)
  const classShares = Object.fromEntries(
    WORKING_CLASS_IDS.map((id) => [id, params.cohortSizes[id] / Math.max(classTotal, 1e-9)]),
  ) as DemographyState['classShares']
  const { crudeBirthRate, crudeDeathRate } = vitalRates(pyramid, FERT_MAX, 1)
  return {
    pyramid,
    tfr: FERT_MAX,
    mortalityIndex: 1,
    netMigrationQ: 0,
    migrationBaselineWelfare: null,
    crudeBirthRate,
    crudeDeathRate,
    workerShareMult: nonRetired > 1e-9 ? workingAge / nonRetired / BASE_WORKER_SHARE : 1,
    // The opening workforce inherits the schooling system encoded by the
    // country recipe. From quarter one the people and the institution become
    // separate stocks: schools can be built quickly; skills cannot.
    humanCapital: params.capacities.education,
    classShares,
    // The pair the professional ceiling is a ratio to. Read off the recipe
    // rather than a constant, so opening a country gives back that country:
    // at the opening school system the ceiling IS the opening share, and the
    // second leg of the class transition contributes nothing until the
    // government schools somebody.
    professionalBaseline: classShares.professionals,
    schoolingBaseline: params.capacities.education,
  }
}

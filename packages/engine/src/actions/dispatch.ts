import { fileDispatch } from '../events/file'
import type { EventId } from '../events/ids'
import type { InstitutionId, StatuteId, TrueState } from '../state/schema'

/**
 * The government's own record, in the paper.
 *
 * Only the two DISCRETE acts qualify — a reform and a statute are single,
 * dated, arguable decisions, and a newspaper would have led on either. Dial
 * moves deliberately do not: a government that nudges the policy rate every
 * quarter for eighty years would bury the wire under its own paperwork, and
 * the minute book (`ui/src/policyRecord.ts`) already files exactly that,
 * against exactly those dials, with the diffing rules that make it honest.
 *
 * This runs inside `applyAction`, before any pipeline step has — which is
 * fine, because `fileDispatch` reads only the tick, the seed and the press.
 * It draws on `obs:news:*`, so no economic substream is touched and an act
 * that files a dispatch is otherwise identical to one that does not.
 */
export function withDispatch(state: TrueState, event: EventId): TrueState {
  return {
    ...state,
    stats: { ...state.stats, news: [...state.stats.news, fileDispatch(state, event)] },
  }
}

/** Which event a reform raises, by institution and direction. A total
 * `Record` over `InstitutionId`, so a sixth institution fails the build until
 * the paper knows what to call widening it and narrowing it. */
export const REFORM_EVENTS: Record<InstitutionId, { up: EventId; down: EventId }> = {
  suffrage: { up: 'reform_suffrage_up', down: 'reform_suffrage_down' },
  press: { up: 'reform_press_up', down: 'reform_press_down' },
  labor_rights: { up: 'reform_labor_rights_up', down: 'reform_labor_rights_down' },
  courts: { up: 'reform_courts_up', down: 'reform_courts_down' },
  repression: { up: 'reform_repression_up', down: 'reform_repression_down' },
}

/** And which a statute raises, climbing or descending its ladder. Total over
 * `StatuteId` for the same reason. */
export const STATUTE_EVENTS: Record<StatuteId, { enacted: EventId; repealed: EventId }> = {
  minimum_wage: {
    enacted: 'statute_minimum_wage_enacted',
    repealed: 'statute_minimum_wage_repealed',
  },
  compulsory_schooling: {
    enacted: 'statute_compulsory_schooling_enacted',
    repealed: 'statute_compulsory_schooling_repealed',
  },
  competition: {
    enacted: 'statute_competition_enacted',
    repealed: 'statute_competition_repealed',
  },
  emissions_standard: {
    enacted: 'statute_emissions_standard_enacted',
    repealed: 'statute_emissions_standard_repealed',
  },
}

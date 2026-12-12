/**
 * The ministry handbook: everything the game knows how to explain about
 * itself, as data rather than as markup.
 * Three complaints made this: nobody could find out what a lever did without
 * pulling it (#33), the methodology behind the published figures existed only
 * in the engine's comments (#32), and there was no manual of the sort a boxed
 * strategy game used to ship with (#80). One portal answers all three, but
 * only if it cannot go stale — so the chapters that describe *things the game
 * has* are GENERATED from the same id lists and copy tables the screens read:
 *
 * - the cabinet chapter walks `LEVER_GROUPS` / `LEVER_COPY` / `CAPACITY_COPY`
 *   / `STATUTE_COPY`, which are total over `DialPath`, `CapacityId` and
 *   `StatuteId` — and a statute's RUNGS come from the engine's own
 *   `STATUTE_LEVELS`, never renamed here;
 * - the wall chapter walks `INDICATOR_IDS` in funding order, taking every word
 *   from `NAMES` and every gate from `INDICATOR_FUNDED_AT`;
 * - the room chapter walks `BLOC_IDS`, `COHORT_IDS`, `INSTITUTION_IDS` and the
 *   platform table; the run chapter walks `GAME_RULE_IDS`, `TURBULENCE_IDS` and `APPOINTMENTS`.
 *
 * A new indicator, lever, statute, bloc, institution, sector or rule therefore appears
 * in the manual the quarter it appears in the game, and — because those tables
 * are compile-enforced `Record`s — cannot appear without words.
 *
 * What is authored here is only the prose that explains MECHANISM, which no id
 * list can generate. Numbers in that prose come from the engine's exported
 * constants wherever the engine exports one, so a retune moves the manual too.
 * Where a number is quoted that the engine does not export (the eight-quarter
 * capacity delivery, the revision schedule), it is quoted the way the cabinet
 * already prints it, and `tests/ui/manual.test.ts` is where that agreement is
 * pinned.
 *
 * This module is pure and has no React in it for the usual reason: content
 * pushed into a component is content nothing can test, and a handbook that
 * silently loses a chapter is worse than no handbook, because the player
 * concludes the game has no answer rather than that the page is broken.
 */

import {
  HUMAN_DEVELOPMENT_INCOME_MAX,
  HUMAN_DEVELOPMENT_INCOME_MIN,
  HUMAN_DEVELOPMENT_LIFE_MAX,
  HUMAN_DEVELOPMENT_LIFE_MIN,
} from '@terrarium/engine'
import {
  cabinetSections, wallSections, roomSections, wireSections, runSections,
  LAST_YEAR, ELECTION_YEARS,
} from './manual/sections'

/** A named thing with an explanation: a lever, an instrument, a bloc. */
export interface ManualEntry {
  term: string
  detail: string
  /** a short marker printed against the term — a capacity gate, a tab, a year */
  meta?: string
}

export interface ManualSection {
  heading: string
  /** paragraphs of explanation, in reading order */
  body?: readonly string[]
  /** the named things this section is about */
  entries?: readonly ManualEntry[]
}

export const MANUAL_CHAPTER_IDS = [
  'briefing',
  'cabinet',
  'wall',
  'figures',
  'economy',
  'room',
  'wire',
  'run',
] as const

export type ManualChapterId = (typeof MANUAL_CHAPTER_IDS)[number]

export interface ManualChapter {
  id: ManualChapterId
  /** the spine's label */
  title: string
  /** one line under the title, and the spine's subtitle */
  blurb: string
  sections: readonly ManualSection[]
}

// ---------- the chapters that are written ----------

const MANUAL_DEFINITION: Record<ManualChapterId, ManualChapter> = {
  briefing: {
    id: 'briefing',
    title: 'THE POSTING',
    blurb: 'What the job is, and how a quarter goes.',
    sections: [
      {
        heading: 'YOUR APPOINTMENT',
        body: [
          `You run a country's economy for a century of quarters, ending in ${LAST_YEAR}. You are not a head of state and you do not command the country: you set rates, write appropriations, fund ministries and spend political capital on reform, and then you watch what an economy full of people who are not consulting you does about it.`,
          'The catch is that you cannot see clearly. Your figures are late, noisy, and quietly revised long after you have staked a career on them. Everything you know about the country arrives through a statistical office you have to pay for.',
          'Every lever is available from the first quarter. The game never tells you no — it lets you find out.',
        ],
      },
      {
        heading: 'THE LOOP',
        body: [
          'A quarter has three parts. READ the wall: what the instruments you have funded are willing to tell you. DRAFT orders in the cabinet: each one is priced in political capital and shows you which classes it reaches before you commit. ENACT, and advance — space bar — and the economy computes a quarter with your orders in it.',
          `An election falls every ${ELECTION_YEARS} years and asks the people holding a ballot whether they will have you again. Lose badly enough, or let the country pass into revolt, and your run can end early.`,
        ],
      },
      {
        heading: 'WHAT IT IS FOR',
        body: [
          'There are no scripted events tied to your policies. A fuel tax reaches the price of bread because transport is an input to agriculture, and for no other reason. Everything surprising in this game is a consequence rather than a rule, which means the way to get better at it is to get better at economics — that is the whole design.',
          'The report card at the end grades prosperity, position, and legitimacy separately: how rich the country became against what you inherited, where it sits between despotism and anarchy, and whether it consented to you. There is no single score, because those three genuinely trade off.',
        ],
      },
      {
        heading: 'WHERE THINGS ARE',
        entries: [
          { term: 'The wall', detail: 'The instruments, the ledger and the corridor plot. Everything you can see about the country.', meta: 'CENTRE' },
          { term: 'The cabinet', detail: 'Every lever, grouped by decision domain, with the draft-and-enact flow pinned below it.', meta: 'RIGHT' },
          { term: 'The wire', detail: 'Rumours and dispatches along the bottom. Some of them are wrong; that is the point.', meta: 'BOTTOM' },
          { term: 'The offices', detail: 'Households, wealth, labour, industry, accounts, finance, the census, the study and the records office — the paperwork that does not fit on the wall.', meta: 'HEADER' },
        ],
      },
    ],
  },
  cabinet: {
    id: 'cabinet',
    title: 'THE CABINET',
    blurb: 'Every lever on the desk, and what pulling it costs.',
    sections: cabinetSections(),
  },
  wall: {
    id: 'wall',
    title: 'THE WALL',
    blurb: 'Every instrument, and the survey that has to exist first.',
    sections: wallSections(),
  },
  figures: {
    id: 'figures',
    title: 'THE FIGURES',
    blurb: 'How a published number is made, and why it is wrong.',
    sections: [
      {
        heading: 'THE OFFICE IS PART OF THE MODEL',
        body: [
          'The fog is not a display effect layered over a known truth. It is manufactured inside the simulation, by a statistical office that is a real institution with a budget, and it is causal: parts of the political system read the PUBLISHED headline rather than the truth. Political capital accrues partly on published growth, and a CPI-indexed appropriation moves on the published inflation print — including the ones later found to have been wrong.',
          'Approval is the exception, and it is the one worth knowing. Households do not read your statistics: their approval moves on the income they actually received, the prices in their own basket, whether they had work, and whether the shops had goods. You can publish a splendid quarter into a country that knows perfectly well how it went. The fog is between you and the country, not between the country and itself.',
          'The noise the office makes is drawn from its own random streams, kept deliberately separate from the economy’s. Measuring the country never changes the country — it only changes what anyone believes about it.',
        ],
      },
      {
        heading: 'THE THREE THINGS A PRINT IS NOT',
        entries: [
          {
            term: 'Not immediate',
            detail: 'A first release describes a quarter that has already ended. A weak office takes two quarters to compile; past half strength it takes one. Price boards are the exception — a market price is read off the market the same quarter, however poor the office is.',
            meta: 'LAG',
          },
          {
            term: 'Not exact',
            detail: 'Noise is added to every print, and it is largest when the office is weakest. Below 45 capacity the office does not publish an error band at all — the print arrives bare, at its least reliable, confessing nothing. Above that it states a band, and the band is honest: it is the office’s own estimate of its uncertainty, and it narrows with capacity without ever reaching zero. Level series carry proportional error and rates carry absolute error, so a small share and a large one are not measured to the same precision.',
            meta: 'NOISE',
          },
          {
            term: 'Not final',
            detail: 'Each measured quarter is published three times: a first release, a revision two quarters later, and a final revision five quarters after that. Later prints are better measured. This means the past changes shape behind you — the recession you responded to may not be the recession that ends up in the record.',
            meta: 'REVISION',
          },
        ],
      },
      {
        heading: 'WHAT MONEY BUYS',
        body: [
          'Funding the statistical office buys three different things in sequence, and it is worth knowing which one you are buying. Below an instrument’s gate, it buys the instrument: the survey does not exist and the plate is blank. Above the gate, it buys speed — the lag falls from two quarters to one at half strength. Throughout, it buys accuracy: the error band narrows steadily with capacity.',
          'It never buys the truth. There is no level of funding at which the wall stops being an estimate.',
        ],
      },
      {
        heading: 'THE HUMAN DEVELOPMENT INDEX',
        body: [
          `The HUMAN DEVELOPMENT instrument combines three official returns for the SAME quarter and revision: life expectancy, workforce skills and real output per person. Health runs from zero at ${HUMAN_DEVELOPMENT_LIFE_MIN} years to one at ${HUMAN_DEVELOPMENT_LIFE_MAX}; skills already run from zero to one; income is placed on a fixed logarithmic scale from ${HUMAN_DEVELOPMENT_INCOME_MIN} to ${HUMAN_DEVELOPMENT_INCOME_MAX} real units per person. Their geometric mean multiplies the three normalized readings and takes the cube root, so strength in one cannot simply erase weakness in another.`,
          'This is Terrarium’s Human Development Index, not a literal UNDP HDI. The game has workforce skills rather than mean and expected years of schooling, and domestic output in engine units rather than PPP national income. The familiar shape is useful; claiming false precision about the inputs would not be.',
          'The index gets no extra survey error of its own. It is constructed from the three published figures already on the desk, and it publishes nothing until all three exist for the same quarter. Their revisions revise it. It is informational only: the index does not feed approval, political capital or the report card.',
          'Like every national average, it can hide who was left behind. Read INCOME INEQUALITY and POVERTY RATE beside it; they remain separate rather than being folded into a second opaque composite.',
        ],
      },
      {
        heading: 'NOT EVERY SURVEY IS AN INSTRUMENT',
        body: [
          'The office publishes breakdowns that are not families of dials. The industrial census reports what each industry produced and how many people it employed. The household survey ranks people into five equal fifths and reports each fifth’s real income and share of all household income. The labour survey reports joblessness and work below training for rural, urban and professional workers. These are in the offices on the header, and they are fogged exactly like the wall: gated on statistical capacity, released with the same lag, revised on the same schedule.',
          'Because each industry is surveyed separately, the five figures do not add up to the published output, and the census states its own uncertainty per table rather than for the release: an enumerator can count heads at a factory gate and has to estimate what the factory made, so the jobs column is measured better than the output column and says so.',
          'The labour page keeps one quick underuse headline on the wall and the class split in the office. Underuse is people without a job plus employed people holding a post below their training. Each class and the headline are sampled independently, so the rows do not add back to the dial; an absent survey means the office does not know, never that mismatch is zero.',
          'The WEALTH office surveys household assets less business loans and overdrafts, alongside public and national net worth. Domestic financial claims cancel in the national total. Use TOTALS or PER PERSON; each historical amount uses its own census, and quarterly flows stay quarterly. Housing, land and pension promises have no stocks here. The household page keeps one quick poverty rate on the wall and the distribution behind it in the office. Poverty means income below one fixed real 1946 basket per person each quarter; the line does not rise when the country grows. The rate can move in steps because the economy models five classes rather than individual households, so the page also carries the poverty gap — how far below the line people remain — and that can improve before a whole class crosses.',
        ],
      },
      {
        heading: 'THE WIRE',
        body: [
          'The wire carries two kinds of traffic and does not label them. Events are reported straight: a drought breaking, a banking crisis, a research breakthrough, an election, a revolt, a country crossing into or out of the corridor. Those come from the steps that caused them and they are not fogged — if the wire says the rains failed, the rains failed.',
          'The rest is the rumour mill: roughly one dispatch a quarter from the same office machinery that makes your prints, surfacing real conditions only about three times in five. That one is a lead, not a reading, and treating it as an instrument is a specific, deliberate way to lose.',
        ],
      },
      {
        heading: 'WHAT IS NEVER FOGGED',
        body: [
          'Some things the government does not need a survey to know, because it wrote them. The treasury’s own books — revenue, outlays, balance, debt, central-bank holdings, reserves, money printed — are exact.',
          'So is the schedule of claims on TRANSFERS: pensions to the retired, relief to the rural and urban poor. That is a rule out of the ministry’s own filing cabinet, so the cabinet shows you who a drafted transfer reaches, and how much of it survives delivery, before you enact it. No other order gets that preview, and the absence is deliberate rather than unfinished — a tax lands on a base you can only estimate, and procurement, public works, research and subsidies reach households through wages and prices rather than through a schedule. There is no exact answer to show.',
          'So is the census. You can always count people — a head count needs clerks, not statisticians — so the population, its age pyramid, its growth rate and the split between the countryside and the towns are all exact at every quarter, funded office or not. The line runs between where somebody lives and what they do for a living: the first is a question on a form, the second is an estimate, so the rural/urban split is exact while the industrial census that says who works in which industry is fogged like everything else. The split covers everyone under 60, the ages the register places; older people are counted by age alone.',
          'What the cabinet will not preview is how households will FEEL about any of it. That would be a preview of your own score.',
        ],
      },
    ],
  },
  economy: {
    id: 'economy',
    title: 'THE ECONOMY',
    blurb: 'What actually happens when you advance a quarter.',
    sections: [
      {
        heading: 'THE ORDER OF A QUARTER',
        body: [
          'A quarter is computed in a fixed order, and the order matters — it is versioned, and changing it changes every historical save. Your enacted orders are applied first; then the following happens, each step reading the state the one before it left.',
        ],
        entries: [
          { term: 'Shocks', detail: 'The crisis clock. Droughts, ruptures and external events land before anyone goes to work.', meta: '1' },
          { term: 'Demography', detail: 'The population pyramid ages by one quarter. Births and deaths respond to the income level households are actually living at.', meta: '2' },
          { term: 'Technology', detail: 'The world frontier advances on its own schedule; your attainment chases it, at a speed your schools and research stock decide.', meta: '3' },
          { term: 'The world', detail: 'Trading partners run their own cycles, setting export demand and world prices. You do not control this and it does not care about you.', meta: '4' },
          { term: 'Finance', detail: 'Credit, asset valuation and bank capital. This is the loop that wants to ratchet — valuation up, collateral up, credit up — and the one that produces crises.', meta: '5' },
          { term: 'Foreign investment', detail: 'Inward productive capital, and the foreign ownership of output that comes with it. Money arrives now; profits leave later.', meta: '6' },
          { term: 'Production', detail: 'Output, given prices, capital, labour and the input-output table that connects every sector to every other.', meta: '7' },
          { term: 'The environment', detail: 'What that output cost outside the market: emissions, and the pollution burden they add to. Nothing reads the burden here — it is spent later, on the mortality schedule and on how often the harvest fails.', meta: '8' },
          { term: 'Trade', detail: 'External flows are booked, reserves move, the exchange rate settles.', meta: '9' },
          { term: 'Fiscal', detail: 'Taxes are collected at the strength of your tax office; programmes are paid out with the leakage your civil service imposes; anything lenders will not finance is printed.', meta: '10' },
          { term: 'Monetary', detail: 'Inflation expectations adapt to what has been happening. Printing feeds them.', meta: '11' },
          { term: 'Prices', detail: 'Sector prices grope toward market clearing around a cost anchor. Unit costs are computed at normal utilisation, not at what was actually produced — otherwise a demand dip would raise unit costs and spiral.', meta: '12' },
          { term: 'Labour', detail: 'Employment, wages and capital accumulation. Wages need all three legs: a slack anchor, productivity passthrough near full employment, and stickiness downward.', meta: '13' },
          { term: 'Classes', detail: 'Incomes and savings by class; approval drifts toward conditions as they were actually experienced.', meta: '14' },
          { term: 'Institutions', detail: 'Societal power, the veto players’ strength, and revolutionary pressure are all re-derived from the economy that just happened.', meta: '15' },
          { term: 'Statistics', detail: 'The office measures the quarter, files it, and releases whatever falls due — first prints, revisions, and rumours for the wire.', meta: '16' },
          { term: 'Politics', detail: 'Political capital accrues from the PUBLISHED numbers. Elections, revolts and coups resolve here.', meta: '17' },
        ],
      },
      {
        heading: 'HOW A POOR COUNTRY GETS RICH',
        body: [
          'Growth here has two valves and needs both. Labour moves out of subsistence agriculture into wage work faster when there is slack demand for it, and investment responds to that slack; between them they are the engine of catch-up. The absorption of surplus rural labour is capped by the rural labour force itself — uncapped, it recreates the Malthusian trap it is supposed to escape.',
          'Technology is a stock, not a purchase. Research money enters a stock that decays, and gains read the stock — so a steady programme is worth far more than a large one-off, and a research programme is therefore a political commitment rather than a budget line. Far from the frontier the same money adapts methods that already exist; close to it, it slows into original work.',
          'Beware the measure: technology attainment is your methods divided by a frontier that keeps moving, so a good programme has to run to stand still. Worse, the index is weighted by output, and growth moves output toward services — the sector furthest from its own frontier. Funding research can lower the index it is meant to raise, while output per worker triples. That is a fact about the measure, not about the policy.',
        ],
      },
      {
        heading: 'DEMAND, PRICES AND THE CYCLE',
        body: [
          'Households spend against a smoothed sense of their habitual income rather than this quarter’s pay packet. That permanent-income smoothing is the main thing damping the business cycle, and it is deliberately tuned so the cycle does not resonate with the election period.',
          'Bond coupons are household income and redemptions are household savings — money paid to bondholders does not vanish. Getting that wrong would make every tax rise an austerity bomb.',
          'Government borrowing raises the private borrowing rate through the price of funding, not by decree: the rate reads last quarter’s bond issuance, softened by how open the economy is. A spending boom can still LIFT private investment through demand, so crowding out is a price, not a guaranteed sign.',
        ],
      },
      {
        heading: 'FINANCE, BUBBLES AND CRISES',
        body: [
          'Finance → Yield Curve shows public borrowing quotes at three months, one year, five years and ten years. Dealers learn from the policy rates they have seen; a rising or inverted curve is a market price shape, never a scripted recession. Credit follows short funding; investment and asset valuation follow five-year funding. The borrowing-maturity order changes new bonds and refinancing, while old coupons stay fixed. Treasury → Savings & Financing shows the average coupon and principal due for renewal: short debt usually starts cheaper, long debt locks costs for longer, and neither always wins. Surpluses meet maturities and buy back remaining debt at market prices. Finance → Central Bank separates purchased assets from foreign reserves and the sovereign fund. Purchases use official GDP and mature after five years; stopping orders leaves remaining holdings easing longer funding until their duration runs off. No coupon income, sales or revaluation are modeled. The wall’s asset figure is market value divided by replacement cost, with parity at 100. Valuation raises collateral, credit raises valuation, and reversion toward profitability and longer funding costs keeps the feedback from becoming a one-way spiral. Cheap money can still pay for a bubble and the crisis it earns.',
          'The bank capital floor is deliberately slack in a boom at the level you inherit, and bites only after a crisis has written capital down. That is the forced deleveraging. You can raise the floor until it binds before the crash, and doing so in time is one of the harder good decisions in the game.',
        ],
      },
      {
        heading: 'FOREIGN CAPITAL, AND WHO OWNS IT',
        body: [
          'Foreign money that builds a factory here is not a bonus for being open. It arrives as ordinary investment demand, it joins the capital stock, and from that quarter on somebody abroad has a claim on the profits of everything it built. The inflow lands on the balance of payments now; the remitted earnings leave household income every quarter afterwards. A country can raise its capital stock this way and still be poorer per head for having done it.',
          'There is no dial marked foreign investment, deliberately: the flow is a product of what an investor is actually looking at, and most of what they are looking at is your country rather than your cabinet. How open the country was built — which is fixed at the founding, and is the single largest reason one country carries more foreign capital than another. Then how small it is, how far its industries still are from the world’s methods, and how much of its capital foreigners already own. Those last three move against you as the country succeeds, so the share falls across a good century even when nothing has gone wrong. The instrument is not a scoreboard.',
          'What the cabinet does reach: the tariff, which raises the cost of the plant an investor would import and repels the marginal project; the administrative ministry, which is the largest single thing you can build for it, because a state that delivers is a state a foreign board will commit capital to; and price stability, which is less a lever than a way to lose one. Past roughly eight percent a year in EITHER direction — a currency losing its value or a slump dragging prices down — contract risk shelves new projects. A large deficit-financed programme will spend most of its quarters past it on the inflation side; a quiet century trips it about as often on the deflation side, which is the half nobody expects.',
          'The corporate tax looks like the lever and is a trap. Cut it and the inflow rises the same quarter, because what attracts a direct investor is after-tax profit as a share of the economy. Hold the cut for a generation and that share is competed back to where it started while the revenue is still gone — you have bought a larger foreign claim on a smaller economy. The same arithmetic runs in reverse through your own tax office: a stronger one collects more of the corporate rate you had already posted, so building it lowers the inflow while remaining one of the best things you can do for the country.',
          'And a warning about succeeding. Research closes the gap between your methods and the world’s, and that gap is part of what attracted the capital in the first place. Funding it lowers foreign investment while raising output per head. That is the right trade, and the instrument will never say so.',
        ],
      },
      {
        heading: 'DEBT AND THE PRESS',
        body: [
          'Debt is priced, not forbidden. A rising debt ratio raises the premium lenders charge; far enough out, they stop lending altogether and a deficit can only be printed. Printed money feeds inflation expectations, which feed prices, which the money interest is watching.',
          'Nothing here is a scripted penalty. Each of those is a mechanism you can watch happen on the wall, if you funded the instrument that watches it.',
        ],
      },
      {
        heading: 'AND WHAT IF YOU WIN',
        body: [
          'A quarter that collects more than it spends pays the bondholders first. That is not a choice you make — it is what a surplus does, and it is why a debt-heavy country cannot bank anything however well it is run. The coupons stop with the principal, which makes the next surplus larger, which is how the last of a national debt tends to go quickly.',
          'Then the question that has no obvious answer arrives: what is a surplus FOR, once there is nothing left to redeem? The desk offers one order, on the revenue drawer. At the bottom of its range the money is banked in a sovereign fund, which earns a modest return abroad — less than the state pays on its own paper, which is the whole reason debt comes first — and that return arrives in the books as its own revenue line. At the top of its range it is handed straight back to the people who paid the income tax, in proportion to what each of them paid. It reaches the shops the quarter after it is paid, like every other pound a household receives — the books close before the spending is decided, so a rebate voted now is demand next quarter.',
          'Neither is free. A fund is a claim the country holds and a rebate is demand the country spends, and the two do quite different things to prices, to the classes and to the room: organised labour wants the money back and the money interest wants the fund. What the fund is unarguably good for is the next bad decade — a deficit spends it before it goes to the auction, so a country with savings does not pay a premium to borrow and does not reach the printing press.',
          'The pensioners are the ones to watch. A rebate follows the income tax, and the retired pay none of it, so a government that hands every surplus back is redistributing away from the people transfers exist to reach. If that is not what you meant, the transfer line is the lever, not this one.',
        ],
      },
    ],
  },
  room: {
    id: 'room',
    title: 'THE ROOM',
    blurb: 'Who has power, what they want, and what they charge.',
    sections: roomSections(),
  },
  wire: {
    id: 'wire',
    title: 'THE WIRE',
    blurb: 'The newspaper: what it knows, what it will never print, and how to read it.',
    sections: wireSections(),
  },
  run: {
    id: 'run',
    title: 'THE RUN',
    blurb: 'Standing orders, appointments, saves and keys.',
    sections: runSections(),
  },
}

export const MANUAL_CHAPTERS: readonly ManualChapter[] = MANUAL_CHAPTER_IDS.map(
  (id) => MANUAL_DEFINITION[id],
)

export function manualChapter(id: ManualChapterId): ManualChapter {
  return MANUAL_DEFINITION[id]
}

/**
 * A stable DOM id for one section, so a search result can be navigated TO
 * rather than merely near.
 *
 * Pure and here rather than in the component because both ends have to agree
 * on the same string — the section that renders the id and the result that
 * scrolls to it — and two independent slug expressions that agree today are
 * the classic way a "jump to result" quietly becomes "open the chapter cover".
 * Prefixed by chapter because headings are only unique WITHIN a chapter.
 */
export function sectionAnchor(chapter: ManualChapterId, heading: string): string {
  const slug = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `manual-${chapter}-${slug}`
}

export interface ManualHit {
  chapter: ManualChapterId
  chapterTitle: string
  heading: string
  /** the entry's term, when the hit is on a named thing rather than prose */
  term: string | null
  /** the sentence the match was found in, for the result list */
  text: string
}

/**
 * Find every place the handbook answers a question.
 *
 * Substring matching on a lowercased haystack, which is the right amount of
 * machinery for a corpus this size: the alternative is a stemmer nobody can
 * test and a relevance score nobody can explain. An empty or one-character
 * query returns nothing rather than everything — a search box that answers
 * "e" with the entire manual has told the player their query failed in the
 * least legible way available.
 */
export function searchManual(query: string): ManualHit[] {
  const needle = query.trim().toLowerCase()
  if (needle.length < 2) return []
  const hits: ManualHit[] = []
  for (const chapter of MANUAL_CHAPTERS) {
    for (const section of chapter.sections) {
      const push = (term: string | null, text: string) => {
        hits.push({ chapter: chapter.id, chapterTitle: chapter.title, heading: section.heading, term, text })
      }
      if (section.heading.toLowerCase().includes(needle)) push(null, section.heading)
      for (const paragraph of section.body ?? []) {
        if (paragraph.toLowerCase().includes(needle)) push(null, paragraph)
      }
      for (const entry of section.entries ?? []) {
        if (
          entry.term.toLowerCase().includes(needle) ||
          entry.detail.toLowerCase().includes(needle) ||
          (entry.meta ?? '').toLowerCase().includes(needle)
        ) {
          push(entry.term, entry.detail)
        }
      }
    }
  }
  return hits
}

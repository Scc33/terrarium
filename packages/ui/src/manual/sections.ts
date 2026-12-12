/** Handbook sections built from the same catalogues as the player controls. */

import {
  APPOINTMENTS,
  BLOC_IDS,
  CAPACITY_IDS,
  CAPACITY_BUILD_QTRS,
  CAPACITY_COST_PER_POINT,
  COHORT_IDS,
  DESK_IDS,
  type DeskId,
  ELECTION_PERIOD,
  END_OF_HISTORY_TICK,
  EVENT_IDS,
  FIRST_YEAR,
  GAME_RULE_IDS,
  TURBULENCE_IDS,
  INDICATOR_FUNDED_AT,
  INSTITUTION_IDS,
  NEWS_REPORT_P,
  NEWS_REPORTS_PER_QTR,
  PC_START,
  PC_COST_CAPACITY,
  PC_COST_REFORM,
  PRESS_ERAS,
  REFORM_WINDOW_AT,
  REFORM_WINDOW_DISCOUNT,
  REVOLT_AT,
  STATUTE_IDS,
  STATUTE_LEVELS,
  STATUTE_PHASE_IN_QTRS,
} from '@terrarium/engine'
import { INDICATOR_IDS } from '@terrarium/observation'
import {
  BLOC_NAMES,
  BLOC_NOTES,
  COHORT_NAMES,
  COHORT_NOTES,
  COUNT_NOTES,
  INSTITUTION_NAMES,
  NAMES,
  PLATFORM_NAMES,
  PLATFORM_NOTES,
} from '../components/labels'
import { RULE_COPY } from '../gameRules'
import { TURBULENCE_COPY } from '../turbulence'
import { CAPACITY_COPY, LEVER_COPY, LEVER_GROUPS } from '../levers'
import { STATUTE_COPY, STATUTE_DRAWER } from '../statutes'
import { BOARD_SLOTS } from '../wallPlan'
import { TERMINAL_AT } from '../maturity'
import type { ManualSection } from '../manual'

/** What the handbook calls each desk, and what it covers. Total `Record`s
 * over the engine's `DeskId`, so a section added to the paper fails the build
 * here until the manual can say what it is for — the same rule the lever,
 * bloc and statute copy follows. */
const DESK_MANUAL_NAMES: Record<DeskId, string> = {
  home: 'HOME',
  labour: 'LABOUR',
  finance: 'FINANCE',
  industry: 'INDUSTRY',
  land: 'THE LAND',
  politics: 'POLITICS',
  abroad: 'ABROAD',
  science: 'SCIENCE',
}

const DESK_MANUAL_NOTES: Record<DeskId, string> = {
  home: 'The cost of living: the shops, the queues, what a household can afford, and the head count as the registrar reports it.',
  labour: 'Work and pay — the queue at the factory gate, the unions, who is leaving the country and who is arriving, and how far apart the top and the bottom have drifted.',
  finance: 'Banks, credit, the bourse, the currency and the public debt. The wire reaches this desk long before a bank supervisor is funded to.',
  industry: 'What the country makes, and whether the plant is running. The transitions live here: the quarter the factories outweigh the fields, and the quarter the offices outweigh the factories.',
  land: 'The harvest, the weather and the air. Droughts are announced here with certainty — nobody needs a statistical office to see the sky.',
  politics: 'The government, the constitution and the street. Elections, coups, revolts, the corridor, and every reform or statute you sign.',
  abroad: 'The world outside and what it is doing to you: the trading partners\u2019 booms and crises, fuel ruptures, the terms of trade, and foreign money arriving or leaving.',
  science: 'Laboratories, schools and the frontier. A breakthrough is announced by the people who made it, so it reaches the page whether or not you can measure what it did.',
}

export const LAST_YEAR = FIRST_YEAR + END_OF_HISTORY_TICK / 4
export const ELECTION_YEARS = ELECTION_PERIOD / 4

// ---------- the chapters that are generated ----------

/** Every lever, in the order the cabinet's drawers are in. */
export const cabinetSections = (): ManualSection[] => [
  {
    heading: 'HOW AN ORDER IS GIVEN',
    body: [
      'Nothing you do takes effect the moment you do it. Moving a dial DRAFTS a change: the cabinet prices it in political capital, shows you who it reaches, and holds it until you enact the quarter. Until then it costs nothing and can be reset.',
      `Political capital is the budget for changing things, not for buying them. You start with ${PC_START} points and earn more each quarter from approval, from published headline growth, and — if you are willing to pay for it that way — from repression. Ordinary policy is cheap; a reform is generational and priced like one.`,
      'Every price you are quoted is the price you are charged. The room objects in advance rather than refusing after the fact: a bloc that minds a change makes it expensive, and no bloc can make it impossible.',
    ],
  },
  ...LEVER_GROUPS.map((group) => ({
    heading: `${group.group} — ${group.tab}`,
    body: [group.brief, group.question, ...(group.note ? [group.note] : [])],
    entries: group.paths.map((path) => ({
      term: LEVER_COPY[path].label,
      detail: `${LEVER_COPY[path].hint} ${LEVER_COPY[path].resists}`,
    })),
  })),
  {
    heading: 'SPENDING — THE THREE APPROPRIATION RULES',
    body: [
      'A spending programme is not a number, it is a rule, and the rule is the decision. FIXED holds the cash amount until you change it, so inflation quietly cuts it every quarter. CPI moves it with each new first-release inflation print — including the wrong ones, because that is the number the treasury has. % GDP claims a share of the latest officially published nominal output, so it moves with a figure that is itself lagged and revised.',
      'This is where the fog reaches the budget. A GDP-share rule cannot be written before the national accounts exist to write it against, and once written it appropriates against a published estimate rather than against the truth.',
    ],
  },
  {
    heading: 'STATE CAPACITY — THE FOUR MINISTRIES',
    body: [
      'Capacity is the slowest and most valuable thing on the desk. A funding programme is paid over eight quarters and arrives over the same eight — an eighth at a time, starting the quarter you enact it, so a little of it is working immediately and none of it is finished for two years. Everything else you do is scaled by what you built.',
      `Authorization costs a flat ${PC_COST_CAPACITY} PC, separate from the cash bill. Each ten capacity points costs ${CAPACITY_COST_PER_POINT / 10} in total, paid over ${CAPACITY_BUILD_QTRS} quarters. Overlapping programmes add their bills; each bill ends with its programme. There is no standing ministry payroll in these books. Capacity decays, so maintaining it means funding later renewals.`,
      'The FUND bid starts at four-fifths of one quarter’s receipts, with a small minimum, then shrinks to the room left after all existing deliveries. One unconstrained bid therefore adds a tenth of those receipts to each of the next eight quarterly bills; building all four at once adds four tenths. The row shows the new bid and any payments already committed separately. The half button reduces the draft’s cash bill; use it again to resize a programme the administration cannot absorb. Its PC price stays flat.',
    ],
    entries: CAPACITY_IDS.map((id) => ({
      term: CAPACITY_COPY[id].label,
      detail: `${CAPACITY_COPY[id].hint} ${CAPACITY_COPY[id].detail}`,
      meta: CAPACITY_COPY[id].effect,
    })),
  },
  {
    heading: `STATUTES — ${STATUTE_DRAWER.tab}`,
    body: [
      STATUTE_DRAWER.brief,
      `A statute is not a dial, and the three differences are the whole register. It ARRIVES rather than switching on — about ${STATUTE_PHASE_IN_QTRS / 4} years from signature to full effect. It costs more to REPEAL than it did to pass, and more the longer it has stood, because the people a law creates defend it. And what the country is actually subject to is never what you wrote: it is the rule times what your civil service and your courts can enforce, less whatever the blocs who mind it decline to obey.`,
      'That last part is the same lesson the tax office teaches. A posted tax rate is not collected revenue and a voted appropriation is not delivered money; a written rule is not an obeyed one. The difference is that here the people evading it have names, and you can see them in the whip count. A government with no inspectorate can post the strictest law in the book and change almost nothing — it will pay the full price for it either way.',
      'A crisis passes legislation. The same unrest that prises open a constitutional reform discounts a statute, for the same reason and by the same amount.',
    ],
    entries: STATUTE_IDS.map((id) => ({
      term: STATUTE_COPY[id].label,
      detail: `${STATUTE_COPY[id].hint} ${STATUTE_COPY[id].effect} ${STATUTE_COPY[id].resists}`,
      meta: STATUTE_LEVELS[id].map((rung) => rung.name).join(' · '),
    })),
  },
  {
    heading: 'INSTITUTIONS — THE SLOWEST DRAWER',
    body: [
      `A reform spends political capital, with no direct treasury payment. Its base price is ${PC_COST_REFORM} PC; the blocs that object add a premium according to their effective power. In a reform window the base price falls to ${PC_COST_REFORM * REFORM_WINDOW_DISCOUNT} PC and the objections soften too. These are votes and bargaining power, not money deducted from revenue.`,
      'Revenue can still change after reform: an angered landed interest reports less of the income and profit tax base, while unhappy financiers raise borrowing costs. Labour rights change wage bargaining; courts and the corridor affect investment, enforcement and the economy that is taxed. Tax administration directly improves collection at unchanged posted rates; other ministries mainly reach revenue through the economy or the information used to govern it.',
      `Unrest past ${REFORM_WINDOW_AT.toFixed(2)} prises a window open, and the window is a DISCOUNT rather than a permission: it cuts the price and softens the veto premium while it lasts. A reform nobody much minds — the courts are the usual example — is affordable in a calm decade to a government that has banked the capital for it. Waiting for a crisis is a way to afford the contested ones, not a condition of reforming at all.`,
      'Institutions are also the y-axis of the corridor. Broadening who may vote, print, organise and sue raises what society can do for itself; repression raises what the state can do to society. Prosperity lives in the band where neither has run away from the other.',
    ],
    entries: INSTITUTION_IDS.map((id) => ({
      term: INSTITUTION_NAMES[id].name,
      detail: INSTITUTION_NAMES[id].note,
    })),
  },
]

/** Every instrument, in the order a statistical office can afford them. */
export const wallSections = (): ManualSection[] => {
  const byGate = [...INDICATOR_IDS].sort(
    (a, b) => INDICATOR_FUNDED_AT[a] - INDICATOR_FUNDED_AT[b] || NAMES[a].plate.localeCompare(NAMES[b].plate),
  )
  return [
    {
      heading: 'READING THE WALL',
      body: [
        `The wall is a board, a rack, and two docked figures. Up to ${BOARD_SLOTS} instruments sit on the board at full size — that is a preference belonging to you and your screen, not to the run, so pinning something does not change the game. Everything else appears as a strip in the rack. The ledger and the corridor plot are docked below.`,
        `An instrument's appearance is diegetic: it tells you how well it is measured. A blank brass plate is an instrument you have not funded. The paper-and-brass dossier face is a hand-compiled ministry return. The green terminal face arrives once the statistical office passes ${Math.round(TERMINAL_AT * 100)} — the same number, better measured.`,
        'A dial face never moves. It is fixed per indicator and measured against a century of play, so the needle position means the same thing in 1950 as in 2040. A reading past the end of the face pegs at the rail with a chevron rather than rescaling the dial — going off the scale is information. A chart, which has printed axis numbers to describe itself with, does the opposite: it frames the dial face and extends past it, because clamping a trace would erase a hyperinflation and a calm decade into the same flat line.',
        'A print stamped REVISED is one the office has since materially corrected: wrong by more than twice the error band it confessed on its first release, and wrong by enough to visibly move the needle. It is deliberately rare — a warning that never turns off is not a warning.',
      ],
    },
    {
      heading: 'THE INSTRUMENTS',
      body: [
        'Each survey needs a minimum statistical-office strength before it reports at all. The number against each instrument is that gate, out of 100. They are listed in the order a country can afford them, which is roughly the order they are worth learning in.',
        'Under the ALL FITTED standing order these gates do not apply: every survey is commissioned from the first quarter and starts measuring at once. It does not start REPORTING at once — the lag is untouched, so the opening quarter or two still show commissioned instruments awaiting their first return, and capacity goes on buying speed and accuracy from there. The gates below describe an ordinary run.',
      ],
      entries: byGate.map((id) => ({
        term: NAMES[id].plate,
        detail: NAMES[id].note,
        meta: `${Math.round(INDICATOR_FUNDED_AT[id] * 100)} · ${NAMES[id].needs}`,
      })),
    },
  ]
}

export const roomSections = (): ManualSection[] => [
  {
    heading: 'THE VETO PLAYERS',
    body: [
      'Bloc power is never authored. It is read off the economy each quarter — the landed interest is as strong as agriculture is large, finance as strong as the credit stock and the debt it holds — which is why a crisis is a political opening rather than a scripted event. What is authored is only what each bloc WANTS.',
      'Favour is judged against the settlement you inherited, not against zero. A government that does nothing keeps the room it was given; a government that governs spends favour.',
      'What spent favour costs you is not a higher price at the cabinet — the quote reads a bloc’s POWER and how much it minds this particular change, never how it feels about you generally. What an aggrieved bloc withdraws is its cooperation with the economy. Industry invests less, organised labour presses harder on wages, the landed pay less of what they owe, and the money interest takes less of your debt at auction. Restoring goodwill will not make a lever cheaper; it will make the country work better.',
    ],
    entries: BLOC_IDS.map((id) => ({ term: BLOC_NAMES[id], detail: BLOC_NOTES[id] })),
  },
  {
    heading: 'THE CLASSES',
    body: [
      'The country is five groups who earn from different places, spend different shares of what they get, and buy different baskets. That is why the same money is a different policy depending on who catches it, and why the cabinet costs a budget line per class rather than per head.',
    ],
    entries: COHORT_IDS.map((id) => ({ term: COHORT_NAMES[id], detail: COHORT_NOTES[id] })),
  },
  {
    heading: 'ELECTIONS',
    body: [
      `An election falls every ${ELECTION_PERIOD} quarters — ${ELECTION_YEARS} years — and the campaign opens two quarters before the vote. Approval drifts toward conditions as households actually experience them, and losses hurt about twice as much as equivalent gains, so a boom that ends level with where it started is a net loss of support.`,
    ],
    entries: [
      { term: 'Support', detail: COUNT_NOTES.support },
      { term: 'The bar', detail: COUNT_NOTES.threshold },
      { term: 'The margin', detail: COUNT_NOTES.margin },
    ],
  },
  {
    heading: 'HOW YOU FIGHT ONE',
    body: [
      'Every platform but the first is a swing bought on credit, and the game names the creditor before you sign.',
    ],
    entries: (Object.keys(PLATFORM_NAMES) as Array<keyof typeof PLATFORM_NAMES>).map((id) => ({
      term: PLATFORM_NAMES[id].replace(/^\w/, (c) => c.toUpperCase()),
      detail: PLATFORM_NOTES[id],
    })),
  },
  {
    heading: 'UNREST, REVOLT AND THE CORRIDOR',
    body: [
      `Unrest reads the hardship households actually experienced, not the unemployment rate — the subsistence valve keeps the impoverished nominally employed, so a country can be in real distress with a respectable labour figure. Above ${REFORM_WINDOW_AT.toFixed(2)} the reform window opens and the elites' veto is discounted. Above ${REVOLT_AT.toFixed(2)} the country is in revolutionary territory.`,
      'Repression damps grievance, but never to zero, and the strain it puts on the corridor is added outside that damping — so the boot always costs something it cannot pay for. It also erodes the press and labour rights while it stands, which is how an extractive government slowly stops being able to hear that anything is wrong.',
      'The corridor plot is the whole thesis in one figure: state capacity along one axis, what society can do for itself along the other, and prosperity in the narrow band where neither has escaped the other. A state with no society is despotism; a society with no state is anarchy. Both are outside the band, and both are reachable.',
    ],
  },
]

/**
 * The press. Generated from the engine's own tables like every other chapter
 * that LISTS something: the desks come from `DESK_IDS`, the ages from
 * `PRESS_ERAS`, and the size of the catalogue is counted rather than claimed
 * — so a desk, an age or a hundred more dispatches appear in the handbook the
 * quarter they appear in the game, and a number here cannot drift away from
 * the one the wire is actually using.
 */
export const wireSections = (): ManualSection[] => [
  {
    heading: 'WHAT THE WIRE IS',
    body: [
      `The wire is a newspaper, not an instrument. It carries ${EVENT_IDS.length} distinct dispatches, and it prints no figures at all — deliberately and permanently. It is written from what is actually happening in the country rather than from what your statistical office has managed to measure, so a dispatch quoting a number would be a survey you never funded, arriving with no lag, no error band and no revision. What it gives you instead is qualitative: bread queues, idle men at the factory gates, whispers that the mint is running hot.`,
      `That makes it the poor state's instrument. Early on, when almost nothing on the wall is fitted, the wire is the only thing telling you what the country feels like — and it is telling you the truth, unreliably. A condition that is true reaches the page about ${Math.round(100 * NEWS_REPORT_P)}% of the time it is noticed, and the desk files at most ${NEWS_REPORTS_PER_QTR} such reports in a quarter. Something that happened — a drought, a crisis, an election, a law — is never held back.`,
    ],
  },
  {
    heading: 'THE DESKS',
    body: [
      'Every dispatch is filed to a section. The archive filters on them, and the ticker along the foot of the screen tags each headline with the desk that filed it.',
    ],
    entries: DESK_IDS.map((id) => ({
      term: DESK_MANUAL_NAMES[id],
      detail: DESK_MANUAL_NOTES[id],
    })),
  },
  {
    heading: 'THE PAPER CHANGES WITH THE CENTURY',
    body: [
      'The same event does not read the same in every decade. A drought in the opening years is a failed harvest and provincial governors asking the capital about bread; the same drought in the nineteen-seventies is an emergency price for grain and a ministry promising a statement. The titles change too, and so does what a quiet quarter is filled with — rationing and the wireless early on, satellite dishes and dealing rooms later.',
      'You will also see the paper stop being a paper. Press freedom is an institution you can widen or narrow like any other, and below a threshold the independent titles disappear from the bylines and the same events arrive over the state\u2019s own wire service instead. The dispatch is unchanged — a captured press never suppresses an event or softens its tone. What changes is who is telling you, which is information the instruments cannot carry.',
    ],
    entries: PRESS_ERAS.map((era) => ({
      term: era.label,
      detail: `From ${era.fromYear}.`,
      meta: String(era.fromYear),
    })),
  },
  {
    heading: 'READING IT',
    entries: [
      {
        term: 'The ticker',
        detail: 'Along the foot of the war room: the three latest headlines, most important first. Select it to open the paper.',
        meta: 'ALWAYS ON',
      },
      {
        term: 'The front page',
        detail: 'One quarter, set as a page — the lead story with the paragraph under it, its columns, its briefs. More than half of all quarters are quiet, so the page you are shown is the latest one that carried anything, and its date says which.',
        meta: 'EDITION',
      },
      {
        term: 'Back numbers',
        detail: 'Page earlier and later through every edition the century printed, skipping the quarters nobody set type for.',
        meta: 'EARLIER / LATER',
      },
      {
        term: 'The archive',
        detail: 'Every dispatch ever filed, newest first, filtered by section and searchable by any word in a headline, a paragraph, or a masthead. This is how you find the last banking crisis.',
        meta: 'THE SPIKE',
      },
    ],
  },
]

export const runSections = (): ManualSection[] => [
  {
    heading: 'THE STANDING ORDERS',
    body: [
      'These are chosen in the posting room and sealed into the save. They are rules of the run, not display settings: the same country, seed and decisions produce a different century under each, which is why they cannot be switched on halfway.',
    ],
    entries: GAME_RULE_IDS.map((id) => ({
      term: RULE_COPY[id].label,
      detail: `${RULE_COPY[id].off.toUpperCase()} — ${RULE_COPY[id].caption.off} ${RULE_COPY[id].on.toUpperCase()} — ${RULE_COPY[id].caption.on}`,
      meta: RULE_COPY[id].mark,
    })),
  },
  {
    heading: 'THE WORLD ABROAD',
    body: [
      'Chosen in the posting room beside the year, and sealed into the save. It sets how often the world outside breaks — the ruptures no policy of yours can cause or prevent — and how far your trading partners swing between boom and slump. It does not soften a shock that does arrive, and it does not touch a crisis your own banks have earned.',
      'The wire always reports a drought or a foreign crash; that is the warning you get. A calmer world is therefore the only honest way to read fewer of them: fewer of them happen.',
    ],
    entries: TURBULENCE_IDS.map((id) => ({
      term: TURBULENCE_COPY[id].label,
      detail: TURBULENCE_COPY[id].caption,
      meta: TURBULENCE_COPY[id].mark ?? 'AS CALIBRATED',
    })),
  },
  {
    heading: 'THE YEAR YOU TAKE OFFICE',
    body: [
      `The book always closes in ${LAST_YEAR}. Taking office later does not change that — it changes what you inherit and how long you have. The quarters before your appointment are governed by a caretaker who builds ministries and holds the opening appropriations at their share of output; it sets no rate and moves no tax. Its orders go into the save's action log like anyone else's, so the country you inherit is the one that was actually lived.`,
      'You are scored only on your own tenure. The standard of living you inherit becomes the baseline you are judged against, and the political clock does not run during the interregnum.',
    ],
    entries: APPOINTMENTS.map((appointment) => ({
      term: `${appointment.year} — ${appointment.name}`,
      detail: appointment.summary,
      meta: `${(END_OF_HISTORY_TICK - appointment.tick) / 4} YEARS`,
    })),
  },
  {
    heading: 'SAVES, DATA, AND WHY THEY DIFFER',
    body: [
      'A save is the country, the seed, and your decisions — a few kilobytes — because the state is not stored, it is replayed. Loading a save re-runs the century from the beginning and arrives at exactly the same place.',
      'That is also what makes a save a bug report. If something looks wrong, export it and say which quarter to look at; anyone can reproduce the exact run.',
      'A data export is the readable record instead: every published figure and revision, the industrial and household surveys, treasury books, head counts, policy minute book, wire and corridor path, plus the public desk as it stands. It includes the replay inputs for provenance, but never the hidden state. The format is versioned so spreadsheets, scripts and other tools can rely on it.',
      'It has one consequence worth knowing: a save from an older build opens only if the whole replay still succeeds. The game attempts the load and commits nothing until it does, then tells you in words if it could not. It will never repair a save to make it open — filling in a field the country predates would open A country, not the one you saved.',
    ],
  },
  {
    heading: 'AT THE KEYBOARD',
    entries: [
      { term: 'Space', detail: 'Advance one quarter. A century is four hundred quarters; this is the verb you will use most.', meta: 'ADVANCE' },
      { term: 'Escape', detail: 'Close whatever paperwork is on the desk.', meta: 'CLOSE' },
      { term: 'Arrow keys', detail: 'Move between the cabinet drawers when a tab has focus. Home and End jump to the first and last.', meta: 'CABINET' },
    ],
  },
]

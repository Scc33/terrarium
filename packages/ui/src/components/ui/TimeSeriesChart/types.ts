import type { ReactNode } from 'react'
import type { BandPoint, PlotPoint, TimePlot } from '../../../plot'

/** which visual register the figure is drawn in — brass on manila, phosphor
 * on near-black, or the quieter cartographic hand */
export type ChartRegister = 'dossier' | 'terminal' | 'map'

export interface ChartTrace {
  key: string
  points: readonly PlotPoint[]
  /** a CSS colour; defaults to the register's own ink */
  color?: string
  width?: number
  dashed?: boolean
  /** fill from the trace down to this value — an area rather than a line */
  fillTo?: number
  fillOpacity?: number
  /** draw the quarter markers and take the hover readout from this trace.
   * With no trace marked, the first one leads. */
  lead?: boolean
}

/** a reference line the rules put there: zero, an index baseline, an election
 * threshold, a banking crisis, the year a scrubber is parked on */
export interface ChartRule {
  axis: 'x' | 'y'
  at: number
  label?: string
  color?: string
  /** solid by default; a dashed rule reads as an annotation rather than a
   * measurement, which is what a crisis marker and a scrub line are */
  dashed?: boolean
  opacity?: number
}

export interface TimeSeriesChartProps {
  traces: readonly ChartTrace[]
  /** a shaded ±band around one series — the office's confessed uncertainty */
  ribbon?: { points: readonly BandPoint[]; color?: string } | undefined
  /** shade the region between two traces, named by key */
  wedge?: { over: string; under: string; color?: string; opacity?: number }
  /** values the axis must contain whatever the data does */
  include?: readonly number[]
  /** breathing room as a fraction of the data span */
  pad?: number
  /** pin the horizontal extent instead of taking it from the data. Stacked
   * figures reading the same century (the census's vital rates over its head
   * count) must share an axis even when one of them published fewer quarters. */
  xDomain?: { x0: number; x1: number }
  rules?: readonly ChartRule[]
  register?: ChartRegister
  width?: number
  height?: number
  /** fill a definite-height parent instead of taking height from the viewBox
   * ratio. Docked wall tiles pass this; their slot is the budget. */
  fill?: boolean
  /** how a value prints on the axis. Defaults to a precision taken from the
   * gridline step, so every label on one axis agrees — leave it alone unless
   * the axis carries a unit. */
  format?: (value: number) => string
  /** how a value prints in the hover readout; defaults to `format`. The
   * terminal register carries a digit more here than on its axis. */
  formatReading?: (value: number) => string
  /** how values print in a selected-range comparison. Defaults to the axis
   * format so a unit is not repeated until the readout no longer fits. */
  formatRange?: (value: number) => string
  /** how a tick prints on the x axis — quarters or years, caller's choice */
  formatTick?: (tick: number) => string
  /** plain-language reading beside the visual, for assistive technology */
  summary: string
  /** what to say when there is not enough published record to draw */
  emptyLabel?: string
  /** a crosshair and a readout following the pointer */
  hover?: boolean
  /** drag or Shift+Arrow to compare two releases. Defaults to `hover`, so
   * every chart that already offers point inspection gets range inspection. */
  rangeSelection?: boolean
  /** extra lines in the hover readout. The point is the LEAD trace's own
   * object, so a caller whose points carry more than `{tick, value}` gets
   * them back — pass the richer array and narrow it here. */
  hoverDetail?: (point: PlotPoint) => ReactNode
  /** instrument-specific ink — revision marks, a "NOW" flag — painted over
   * the traces with the plot's own scales. The escape hatch that keeps this
   * component from growing per-instrument knowledge. */
  overlay?: (plot: TimePlot) => ReactNode
  className?: string
}

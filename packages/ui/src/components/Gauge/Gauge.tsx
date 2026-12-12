/** The maturity switch — one instrument identity, rendered at its current era. */

import type { IndicatorId, IndicatorSeries } from '@terrarium/observation'
import type { InstrumentPresentation } from '../../perPerson'
import type { InstrumentAccess } from '../../maturity'
import { AnalogGauge } from '../AnalogGauge/AnalogGauge'
import { BlankPlate } from '../BlankPlate/BlankPlate'
import { TerminalTicker } from '../TerminalTicker/TerminalTicker'

interface GaugeProps {
  indicator: IndicatorId
  access: InstrumentAccess
  series?: IndicatorSeries | undefined
  presentation?: InstrumentPresentation
  now: number
  appointedAt: number
  onOpenCapacity?: (() => void) | undefined
}

export function Gauge({ indicator, access, series, presentation, now, appointedAt, onOpenCapacity }: GaugeProps) {
  if (access.availability !== 'reporting') {
    return (
      <BlankPlate
        indicator={indicator}
        availability={access.availability}
        currentCapacity={access.currentCapacity}
        fundedAt={access.fundedAt}
        onOpenCapacity={onOpenCapacity}
      />
    )
  }
  switch (access.maturity) {
    case 'unmeasured':
      return null
    case 'dossier':
      return <AnalogGauge indicator={indicator} series={series!} presentation={presentation} now={now} />
    case 'terminal':
      return <TerminalTicker indicator={indicator} series={series!} presentation={presentation} now={now} appointedAt={appointedAt} />
  }
}

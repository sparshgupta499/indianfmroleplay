import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { YearRecord } from '../simulation/types';

interface MacroChartsProps {
  history: YearRecord[];
}

interface ChartPoint {
  label: string;
  gdpGrowth: number | null;
  inflation: number | null;
  unemployment: number | null;
  fiscalDeficit: number | null;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value?: number | null;
    name?: string;
    color?: string;
  }>;
  label?: string;
  unit: string;
  metricTitle: string;
}

function ChartTooltip({ active, payload, label, unit, metricTitle }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const pointValue = payload[0]?.value;
  if (pointValue === null || pointValue === undefined) return null;

  return (
    <div className="rounded-lg border border-slate-700 bg-[#0A1324] px-3 py-2 shadow-lg">
      <p className="text-xs font-medium text-slate-400">{label}</p>
      <p className="font-mono-tabular mt-0.5 text-sm font-semibold text-slate-50">
        {metricTitle}: {pointValue.toFixed(1)}
        {unit}
      </p>
    </div>
  );
}

export function MacroCharts({ history }: MacroChartsProps) {
  const slots = [0, 1, 2, 3];
  const chartData: ChartPoint[] = slots.map((yr) => {
    const match = history.find((item) => item.year === yr);
    return {
      label: yr === 0 ? 'Yr 0' : `Yr ${yr}`,
      gdpGrowth: match ? match.indicators.gdpGrowth : null,
      inflation: match ? match.indicators.inflation : null,
      unemployment: match ? match.indicators.unemployment : null,
      fiscalDeficit: match ? match.indicators.fiscalDeficit : null,
    };
  });

  const chartSpecs = [
    {
      key: 'gdpGrowth' as const,
      title: 'Real GDP Growth Trend',
      subtitle: 'Annual percentage expansion (Target ≥ 6.5%)',
      color: '#10B981',
      gradientId: 'gdpGradient',
      domain: [2, 10] as [number, number],
      refValue: 6.5,
      refLabel: '6.5% Target',
      refColor: '#34D399',
      unit: '%',
    },
    {
      key: 'inflation' as const,
      title: 'CPI Inflation Trend',
      subtitle: 'Consumer price growth (RBI ceiling 6.0%)',
      color: '#F59E0B',
      gradientId: 'infGradient',
      domain: [2, 11] as [number, number],
      refValue: 6.0,
      refLabel: '6.0% Ceiling',
      refColor: '#F87171',
      unit: '%',
    },
    {
      key: 'unemployment' as const,
      title: 'Unemployment Rate Trend',
      subtitle: 'Share of labour force seeking work',
      color: '#38BDF8',
      gradientId: 'unempGradient',
      domain: [3, 12] as [number, number],
      refValue: 7.2,
      refLabel: '7.2% Base',
      refColor: '#94A3B8',
      unit: '%',
    },
    {
      key: 'fiscalDeficit' as const,
      title: 'Fiscal Deficit Trend',
      subtitle: 'Annual borrowing gap as % of GDP (FRBM 4.5%)',
      color: '#FB7185',
      gradientId: 'deficitGradient',
      domain: [2, 11] as [number, number],
      refValue: 4.5,
      refLabel: '4.5% Target',
      refColor: '#34D399',
      unit: '%',
    },
  ];

  return (
    <section aria-labelledby="charts-heading">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="charts-heading"
            className="font-display text-lg font-semibold text-slate-100 sm:text-xl"
          >
            Three-Year Macroeconomic Trajectory
          </h2>
          <p className="text-xs text-slate-400">
            Charts update immediately after each Union Budget is enacted
          </p>
        </div>
        <span className="text-xs text-slate-400">
          {history.length - 1} of 3 crisis years simulated
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
        {chartSpecs.map((spec) => (
          <div
            key={spec.key}
            className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-5"
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-100">
                  {spec.title}
                </h3>
                <p className="text-xs text-slate-400">{spec.subtitle}</p>
              </div>
              <span className="font-mono-tabular text-sm font-semibold text-slate-200">
                {history[history.length - 1].indicators[spec.key].toFixed(1)}
                {spec.unit}
              </span>
            </div>

            <div className="h-[210px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id={spec.gradientId} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={spec.color} stopOpacity={0.28} />
                      <stop offset="95%" stopColor={spec.color} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="#1E293B"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    stroke="#94A3B8"
                    tick={{ fill: '#94A3B8', fontSize: 12 }}
                    tickLine={false}
                    axisLine={{ stroke: '#334155' }}
                  />
                  <YAxis
                    domain={spec.domain}
                    stroke="#94A3B8"
                    tick={{ fill: '#94A3B8', fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    content={
                      <ChartTooltip unit={spec.unit} metricTitle={spec.title} />
                    }
                  />
                  <ReferenceLine
                    y={spec.refValue}
                    stroke={spec.refColor}
                    strokeDasharray="4 4"
                    strokeOpacity={0.7}
                    label={{
                      value: spec.refLabel,
                      position: 'insideTopRight',
                      fill: spec.refColor,
                      fontSize: 11,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey={spec.key}
                    stroke={spec.color}
                    strokeWidth={2.5}
                    fill={`url(#${spec.gradientId})`}
                    dot={{
                      r: 4.5,
                      fill: '#070D19',
                      stroke: spec.color,
                      strokeWidth: 2.5,
                    }}
                    activeDot={{
                      r: 6,
                      fill: spec.color,
                      stroke: '#070D19',
                      strokeWidth: 2,
                    }}
                    connectNulls={false}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

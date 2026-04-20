import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import { historicoMensal } from '../data/mockData'
import { formatCurrency } from '../utils/format'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-3 shadow-xl text-xs min-w-[190px]">
      <p className="font-semibold text-slate-300 mb-2.5 border-b border-slate-700 pb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center justify-between gap-6 mb-1.5 last:mb-0">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
            <span className="text-slate-400">{p.name}</span>
          </span>
          <span className="font-semibold text-slate-100">{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

const LEGEND = [
  { cor: '#10B981', label: 'Receita' },
  { cor: '#EF4444', label: 'Gastos' },
  { cor: '#8B5CF6', label: 'Patrimônio' },
]

export default function EvolucaoChart() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-100">Evolução Financeira</h2>
          <p className="text-[11px] text-slate-500 mt-0.5">Últimos 6 meses</p>
        </div>
        <div className="flex items-center gap-5">
          {LEGEND.map(({ cor, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className="w-3 h-1 rounded" style={{ backgroundColor: cor }} />
              <span className="text-[11px] text-slate-400">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <ComposedChart data={historicoMensal} margin={{ top: 4, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis
            dataKey="mes"
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="lr"
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => `R$${(v / 1000).toFixed(0)}k`}
            width={42}
          />
          <YAxis
            yAxisId="rr"
            orientation="right"
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => `R$${(v / 1000).toFixed(0)}k`}
            width={50}
          />
          <Tooltip content={<ChartTooltip />} />
          <Area
            yAxisId="lr" type="monotone" dataKey="receita" name="Receita"
            fill="#10B981" fillOpacity={0.07} stroke="#10B981" strokeWidth={2}
            dot={false} activeDot={{ r: 4, strokeWidth: 0 }}
          />
          <Area
            yAxisId="lr" type="monotone" dataKey="gastos" name="Gastos"
            fill="#EF4444" fillOpacity={0.07} stroke="#EF4444" strokeWidth={2}
            dot={false} activeDot={{ r: 4, strokeWidth: 0 }}
          />
          <Line
            yAxisId="rr" type="monotone" dataKey="patrimonio" name="Patrimônio"
            stroke="#8B5CF6" strokeWidth={2.5}
            dot={{ fill: '#8B5CF6', r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, strokeWidth: 0 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

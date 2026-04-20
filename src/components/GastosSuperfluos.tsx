import { AlertTriangle, TrendingUp, Pencil, Plus } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts'
import type { GastoSuperfluos } from '../types'
import { formatCurrency } from '../utils/format'

interface Props {
  gastos: GastoSuperfluos[]
  limite: number
  onAdd: () => void
  onEdit: (item: GastoSuperfluos) => void
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const BarTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 shadow-xl text-xs">
      <p className="text-slate-400 mb-1">{d.payload.fullName}</p>
      <p className={`font-semibold ${d.payload.excedeu ? 'text-red-400' : 'text-slate-100'}`}>{formatCurrency(d.value)}</p>
      {d.payload.excedeu && <p className="text-red-500 mt-0.5">Acima do limite</p>}
    </div>
  )
}

export default function GastosSuperfluos({ gastos, limite, onAdd, onEdit }: Props) {
  const total     = gastos.reduce((s, g) => s + g.valor, 0)
  const excedeu   = total > limite
  const pctLimite = limite > 0 ? (total / limite) * 100 : 0

  const chartData = gastos.map(g => ({
    name: g.categoria.length > 9 ? g.categoria.slice(0, 8) + '…' : g.categoria,
    fullName: g.categoria,
    valor: g.valor,
    cor: g.cor,
    excedeu: g.valor > g.limite,
  }))

  const barLineColor = excedeu ? '#EF4444' : pctLimite > 75 ? '#F59E0B' : '#10B981'

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden h-full flex flex-col">

      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-800 flex items-start justify-between">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-100">Gastos Supérfluos</h2>
          <p className="text-[11px] text-slate-500 mt-0.5">Despesas não essenciais</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className={`text-xl font-bold tracking-tight ${excedeu ? 'text-red-400' : 'text-slate-100'}`}>{formatCurrency(total)}</div>
            <div className="text-[11px] text-slate-500">Limite: {formatCurrency(limite)}</div>
          </div>
          <button
            onClick={onAdd}
            title="Adicionar categoria"
            className="shrink-0 w-8 h-8 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors"
          >
            <Plus size={16} className="text-white" />
          </button>
        </div>
      </div>

      {/* Alert */}
      {excedeu && (
        <div className="mx-4 mt-4 flex items-start gap-2.5 bg-red-500/10 border border-red-500/25 rounded-lg px-3.5 py-2.5">
          <AlertTriangle size={14} className="text-red-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-[12px] font-semibold text-red-400">Limite ultrapassado em {formatCurrency(total - limite)}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">{pctLimite.toFixed(0)}% do limite mensal utilizado</p>
          </div>
        </div>
      )}

      {/* Limit bar */}
      <div className="px-6 pt-4 pb-1">
        <div className="flex justify-between text-[11px] mb-1.5">
          <span className="text-slate-500">Uso do limite mensal</span>
          <span className={`font-semibold ${excedeu ? 'text-red-400' : pctLimite > 75 ? 'text-amber-400' : 'text-slate-400'}`}>{pctLimite.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div className="h-1.5 rounded-full transition-all duration-700" style={{ width: `${Math.min(pctLimite, 100)}%`, backgroundColor: barLineColor }} />
        </div>
      </div>

      {/* Bar chart */}
      {gastos.length > 0 && (
        <div className="px-3 pt-2 pb-0">
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={chartData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<BarTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="valor" radius={[4, 4, 0, 0]} maxBarSize={40}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.excedeu ? '#EF4444' : entry.cor} fillOpacity={entry.excedeu ? 0.9 : 0.75} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Category list */}
      <div className="px-5 pb-5 pt-2 space-y-3 flex-1">
        {gastos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-slate-600">
            <span className="text-3xl mb-3">💸</span>
            <p className="text-sm">Nenhuma categoria cadastrada</p>
            <button onClick={onAdd} className="mt-3 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">+ Adicionar categoria</button>
          </div>
        ) : gastos.map((g) => {
          const pct = g.limite > 0 ? (g.valor / g.limite) * 100 : 0
          const over = g.valor > g.limite
          return (
            <div key={g.categoria} className="flex items-center gap-3 group">
              <span className="text-base leading-none w-5 shrink-0">{g.icone}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[12px] font-medium text-slate-300 truncate">{g.categoria}</span>
                    <button
                      onClick={() => onEdit(g)}
                      title="Editar"
                      className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-500 hover:text-slate-200 hover:bg-slate-700 rounded transition-all"
                    >
                      <Pencil size={10} />
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5 ml-2 shrink-0">
                    {over && <TrendingUp size={10} className="text-red-400" />}
                    <span className={`text-[12px] font-semibold ${over ? 'text-red-400' : 'text-slate-200'}`}>{formatCurrency(g.valor)}</span>
                  </div>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                  <div className="h-1 rounded-full transition-all duration-700" style={{ width: `${Math.min(pct, 100)}%`, backgroundColor: over ? '#EF4444' : g.cor }} />
                </div>
                <div className="flex justify-between mt-0.5">
                  <span className="text-[10px] text-slate-600">{pct.toFixed(0)}% do limite</span>
                  <span className="text-[10px] text-slate-600">Lim: {formatCurrency(g.limite)}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

    </div>
  )
}

import { TrendingUp, TrendingDown, Activity, Target, Pencil, Plus } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import type { Investimento } from '../types'
import { formatCurrency, formatPercent } from '../utils/format'

interface Props {
  investimentos: Investimento[]
  meta: number
  onAdd: () => void
  onEdit: (item: Investimento) => void
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PieTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 shadow-xl text-xs">
      <p className="text-slate-400 mb-1">{d.name}</p>
      <p className="font-semibold text-slate-100">{formatCurrency(d.value)}</p>
      <p className="text-slate-500 mt-0.5">{(d.percent * 100).toFixed(1)}% da carteira</p>
    </div>
  )
}

export default function Investimentos({ investimentos, meta, onAdd, onEdit }: Props) {
  const totalInvestido  = investimentos.reduce((s, i) => s + i.valor, 0)
  const totalRendimento = investimentos.reduce((s, i) => s + i.rendimento, 0)
  const rentMedia       = totalInvestido > 0
    ? investimentos.reduce((s, i) => s + i.rentabilidade * i.valor, 0) / totalInvestido
    : 0
  const metaProgress    = meta > 0 ? (totalInvestido / meta) * 100 : 0

  const pieData = investimentos.map(i => ({ name: i.tipo, value: i.valor, cor: i.cor }))

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-100">Carteira de Investimentos</h2>
          <p className="text-[11px] text-slate-500 mt-0.5">Visão geral e performance</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <Activity size={12} className="text-indigo-400" />
            <span>Atualizado hoje</span>
          </div>
          <button onClick={onAdd} title="Adicionar investimento" className="w-8 h-8 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors">
            <Plus size={16} className="text-white" />
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 border-b border-slate-800">
        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/40">
          <div className="flex items-center gap-2 mb-3">
            <Target size={13} className="text-violet-400" />
            <p className="text-[11px] text-slate-400 font-medium">Total Investido</p>
          </div>
          <p className="text-[22px] font-bold text-violet-400 tracking-tight">{formatCurrency(totalInvestido)}</p>
          <div className="mt-3">
            <div className="flex justify-between text-[11px] text-slate-500 mb-1.5">
              <span>Meta: {formatCurrency(meta)}</span>
              <span className="font-semibold text-violet-400">{metaProgress.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
              <div className="h-1.5 rounded-full bg-violet-500 transition-all duration-700" style={{ width: `${Math.min(metaProgress, 100)}%` }} />
            </div>
          </div>
        </div>

        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/40">
          <div className="flex items-center gap-2 mb-3">
            {totalRendimento >= 0 ? <TrendingUp size={13} className="text-emerald-400" /> : <TrendingDown size={13} className="text-red-400" />}
            <p className="text-[11px] text-slate-400 font-medium">Rendimento no Mês</p>
          </div>
          <p className={`text-[22px] font-bold tracking-tight ${totalRendimento >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {totalRendimento >= 0 ? '+' : ''}{formatCurrency(totalRendimento)}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Soma de todos os ativos</p>
        </div>

        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/40">
          <div className="flex items-center gap-2 mb-3">
            {rentMedia >= 0 ? <TrendingUp size={13} className="text-emerald-400" /> : <TrendingDown size={13} className="text-red-400" />}
            <p className="text-[11px] text-slate-400 font-medium">Rentabilidade Média</p>
          </div>
          <p className={`text-[22px] font-bold tracking-tight ${rentMedia >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {formatPercent(rentMedia, 2)}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Média ponderada da carteira</p>
        </div>
      </div>

      {/* Donut + Table */}
      <div className="grid grid-cols-1 lg:grid-cols-5">

        {/* Donut */}
        <div className="lg:col-span-2 p-6 border-b lg:border-b-0 lg:border-r border-slate-800">
          <h3 className="text-[12px] font-semibold text-slate-400 uppercase tracking-widest mb-4">Alocação</h3>
          {investimentos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-slate-600">
              <span className="text-3xl mb-3">📊</span>
              <p className="text-sm">Nenhum ativo cadastrado</p>
            </div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={185}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={52} outerRadius={80} paddingAngle={3} dataKey="value" strokeWidth={0}>
                    {pieData.map((entry, i) => <Cell key={i} fill={entry.cor} opacity={0.85} />)}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-3 space-y-2.5">
                {pieData.map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-sm shrink-0" style={{ backgroundColor: item.cor }} />
                      <span className="text-[12px] text-slate-400">{item.name}</span>
                    </div>
                    <span className="text-[12px] font-semibold text-slate-300">
                      {totalInvestido > 0 ? ((item.value / totalInvestido) * 100).toFixed(1) : '0.0'}%
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Table */}
        <div className="lg:col-span-3 overflow-x-auto">
          {investimentos.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-12 text-slate-600">
              <button onClick={onAdd} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">+ Adicionar primeiro investimento</button>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left px-6 py-3 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Ativo</th>
                  <th className="text-right px-4 py-3 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Valor</th>
                  <th className="text-right px-4 py-3 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Rent.</th>
                  <th className="text-right px-6 py-3 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Rendimento</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {investimentos.map((inv) => {
                  const pct = totalInvestido > 0 ? (inv.valor / totalInvestido) * 100 : 0
                  return (
                    <tr key={inv.tipo} className="hover:bg-slate-800/25 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-1.5 h-9 rounded-full shrink-0" style={{ backgroundColor: inv.cor }} />
                          <div className="flex items-center gap-2">
                            <div>
                              <div className="text-[13px] font-medium text-slate-200">{inv.tipo}</div>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <div className="w-14 bg-slate-800 rounded-full h-0.5">
                                  <div className="h-0.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: inv.cor }} />
                                </div>
                                <span className="text-[10px] text-slate-600">{pct.toFixed(1)}%</span>
                              </div>
                            </div>
                            <button onClick={() => onEdit(inv)} title="Editar" className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-slate-200 hover:bg-slate-700 rounded transition-all">
                              <Pencil size={11} />
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="text-[13px] font-semibold text-slate-100">{formatCurrency(inv.valor)}</span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className={`inline-flex items-center gap-1 text-[12px] font-semibold ${inv.rentabilidade >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {inv.rentabilidade >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                          {formatPercent(inv.rentabilidade)}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`text-[13px] font-semibold ${inv.rendimento >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {inv.rendimento >= 0 ? '+' : ''}{formatCurrency(inv.rendimento)}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-700/60 bg-slate-800/20">
                  <td className="px-6 py-3.5 text-[12px] font-semibold text-slate-400">Total</td>
                  <td className="px-4 py-3.5 text-right text-[13px] font-bold text-violet-400">{formatCurrency(totalInvestido)}</td>
                  <td className="px-4 py-3.5 text-right text-[13px] font-bold text-emerald-400">{formatPercent(rentMedia, 2)}</td>
                  <td className="px-6 py-3.5 text-right text-[13px] font-bold text-emerald-400">{totalRendimento >= 0 ? '+' : ''}{formatCurrency(totalRendimento)}</td>
                </tr>
              </tfoot>
            </table>
          )}
        </div>
      </div>

    </div>
  )
}

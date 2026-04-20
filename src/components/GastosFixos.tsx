import { CheckCircle2, Clock, AlertCircle } from 'lucide-react'
import type { GastoFixo } from '../types'
import { formatCurrency } from '../utils/format'

interface Props {
  gastos: GastoFixo[]
  receita: number
}

export default function GastosFixos({ gastos, receita }: Props) {
  const total    = gastos.reduce((s, g) => s + g.valor, 0)
  const pagos    = gastos.filter(g => g.status === 'pago').reduce((s, g) => s + g.valor, 0)
  const pendentes = total - pagos
  const pct      = (total / receita) * 100

  const barColor =
    pct > 50 ? 'bg-red-500' : pct > 35 ? 'bg-amber-500' : 'bg-emerald-500'
  const pctColor =
    pct > 50 ? 'text-red-400' : pct > 35 ? 'text-amber-400' : 'text-emerald-400'

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden h-full flex flex-col">

      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-800 flex items-start justify-between">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-100">Gastos Fixos</h2>
          <p className="text-[11px] text-slate-500 mt-0.5">Despesas recorrentes mensais</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-slate-100 tracking-tight">{formatCurrency(total)}</div>
          <div className={`text-[11px] font-semibold ${pctColor}`}>{pct.toFixed(1)}% da receita</div>
        </div>
      </div>

      {/* Progress summary */}
      <div className="px-6 py-3.5 border-b border-slate-800/60 bg-slate-800/20">
        <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
          <span>Comprometimento da receita</span>
          <span className={`font-semibold ${pctColor}`}>{pct.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div
            className={`h-1.5 rounded-full transition-all duration-700 ${barColor}`}
            style={{ width: `${Math.min(pct, 100)}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2.5">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={11} className="text-emerald-400" />
            <span className="text-[11px] text-slate-500">
              Pagos: <span className="text-emerald-400 font-semibold">{formatCurrency(pagos)}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={11} className="text-amber-400" />
            <span className="text-[11px] text-slate-500">
              Pendentes: <span className="text-amber-400 font-semibold">{formatCurrency(pendentes)}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800/60">
              <th className="text-left px-6 py-2.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Despesa</th>
              <th className="text-right px-4 py-2.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Valor</th>
              <th className="text-center px-4 py-2.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest hidden sm:table-cell">Venc.</th>
              <th className="text-center px-4 py-2.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest hidden md:table-cell">Peso</th>
              <th className="text-center px-4 py-2.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40">
            {gastos.map((gasto) => {
              const peso = (gasto.valor / total) * 100
              return (
                <tr key={gasto.id} className="hover:bg-slate-800/25 transition-colors group">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="text-base leading-none">{gasto.icone}</span>
                      <div>
                        <div className="text-[13px] font-medium text-slate-200">{gasto.nome}</div>
                        <div className="text-[11px] text-slate-600">{gasto.categoria}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span className="text-[13px] font-semibold text-slate-100">{formatCurrency(gasto.valor)}</span>
                  </td>
                  <td className="px-4 py-3.5 text-center hidden sm:table-cell">
                    <span className="text-[11px] text-slate-500">Dia {gasto.vencimento}</span>
                  </td>
                  <td className="px-4 py-3.5 text-center hidden md:table-cell">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-14 bg-slate-800 rounded-full h-1">
                        <div
                          className="h-1 rounded-full bg-indigo-500/70"
                          style={{ width: `${peso}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-slate-500 w-7 text-left">{peso.toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    {gasto.status === 'pago' ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                        <CheckCircle2 size={9} />
                        Pago
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
                        <Clock size={9} />
                        Pendente
                      </span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

    </div>
  )
}

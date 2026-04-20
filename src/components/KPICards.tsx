import type { ReactNode } from 'react'
import { DollarSign, TrendingDown, Wallet, PiggyBank } from 'lucide-react'
import { formatCurrency } from '../utils/format'

interface Props {
  receita: number
  totalGastos: number
  saldoLivre: number
  totalInvestido: number
}

interface CardProps {
  label: string
  value: number
  sub: string
  icon: ReactNode
  iconBg: string
  valueColor: string
  badge?: string
  badgeCls?: string
}

function KPICard({ label, value, sub, icon, iconBg, valueColor, badge, badgeCls }: CardProps) {
  return (
    <div className="card-shine bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
        {badge && (
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${badgeCls}`}>
            {badge}
          </span>
        )}
      </div>
      <div className={`text-[22px] font-bold ${valueColor} mb-1 tracking-tight`}>
        {formatCurrency(value)}
      </div>
      <div className="text-[13px] font-medium text-slate-300">{label}</div>
      <div className="text-[11px] text-slate-500 mt-0.5">{sub}</div>
    </div>
  )
}

export default function KPICards({ receita, totalGastos, saldoLivre, totalInvestido }: Props) {
  const gastosPct = (totalGastos / receita) * 100
  const saldoPct   = (saldoLivre / receita) * 100

  const gastoBadge =
    gastosPct > 80 ? { text: '⚠ Alto',    cls: 'bg-red-500/20 text-red-400' }
    : gastosPct > 60 ? { text: 'Moderado', cls: 'bg-amber-500/20 text-amber-400' }
    :                  { text: 'Saudável', cls: 'bg-emerald-500/20 text-emerald-400' }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <KPICard
        label="Receita Mensal"
        value={receita}
        sub="Salário + rendimentos"
        icon={<DollarSign size={18} className="text-emerald-400" />}
        iconBg="bg-emerald-500/10"
        valueColor="text-emerald-400"
      />
      <KPICard
        label="Total de Gastos"
        value={totalGastos}
        sub={`${gastosPct.toFixed(1)}% da receita comprometida`}
        icon={<TrendingDown size={18} className="text-red-400" />}
        iconBg="bg-red-500/10"
        valueColor="text-red-400"
        badge={gastoBadge.text}
        badgeCls={gastoBadge.cls}
      />
      <KPICard
        label="Saldo Livre"
        value={saldoLivre}
        sub={`${saldoPct.toFixed(1)}% da receita disponível`}
        icon={<Wallet size={18} className={saldoLivre >= 0 ? 'text-blue-400' : 'text-red-400'} />}
        iconBg={saldoLivre >= 0 ? 'bg-blue-500/10' : 'bg-red-500/10'}
        valueColor={saldoLivre >= 0 ? 'text-blue-400' : 'text-red-400'}
      />
      <KPICard
        label="Patrimônio Investido"
        value={totalInvestido}
        sub="Carteira total consolidada"
        icon={<PiggyBank size={18} className="text-violet-400" />}
        iconBg="bg-violet-500/10"
        valueColor="text-violet-400"
        badge="+2.9%"
        badgeCls="bg-emerald-500/20 text-emerald-400"
      />
    </div>
  )
}

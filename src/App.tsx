import Header from './components/Header'
import KPICards from './components/KPICards'
import GastosFixos from './components/GastosFixos'
import GastosSuperfluos from './components/GastosSuperfluos'
import Investimentos from './components/Investimentos'
import {
  gastosFixosData,
  gastosSuperfluosData,
  investimentosData,
  receitaMensal,
  limiteTotalSuperfluos,
  metaPatrimonio,
} from './data/mockData'

export default function App() {
  const totalFixos      = gastosFixosData.reduce((s, g) => s + g.valor, 0)
  const totalSuperfluos = gastosSuperfluosData.reduce((s, g) => s + g.valor, 0)
  const totalInvestido  = investimentosData.reduce((s, i) => s + i.valor, 0)
  const totalGastos     = totalFixos + totalSuperfluos
  const saldoLivre      = receitaMensal - totalGastos

  return (
    <div className="min-h-screen text-slate-100">
      <Header />

      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8 space-y-6">

        {/* KPI Cards */}
        <KPICards
          receita={receitaMensal}
          totalGastos={totalGastos}
          saldoLivre={saldoLivre}
          totalInvestido={totalInvestido}
        />

        {/* Gastos: Fixos + Supérfluos */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-7">
            <GastosFixos gastos={gastosFixosData} receita={receitaMensal} />
          </div>
          <div className="xl:col-span-5">
            <GastosSuperfluos gastos={gastosSuperfluosData} limite={limiteTotalSuperfluos} />
          </div>
        </div>

        {/* Investimentos */}
        <Investimentos investimentos={investimentosData} meta={metaPatrimonio} />

        {/* Footer */}
        <div className="text-center text-[11px] text-slate-700 pb-4">
          FinDash · Dados simulados para demonstração · Abril 2026
        </div>

      </main>
    </div>
  )
}

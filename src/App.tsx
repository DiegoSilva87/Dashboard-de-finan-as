import { useState, useEffect } from 'react'
import Header from './components/Header'
import KPICards from './components/KPICards'
import GastosFixos from './components/GastosFixos'
import GastosSuperfluos from './components/GastosSuperfluos'
import Investimentos from './components/Investimentos'
import EvolucaoChart from './components/EvolucaoChart'
import ModalGastoFixo from './components/ModalGastoFixo'
import ModalGastoSuperfluos from './components/ModalGastoSuperfluos'
import ModalInvestimento from './components/ModalInvestimento'
import ModalConfig from './components/ModalConfig'
import {
  gastosFixosData, gastosSuperfluosData, investimentosData,
  receitaMensal, limiteTotalSuperfluos, metaPatrimonio,
} from './data/mockData'
import type { GastoFixo, GastoSuperfluos, Investimento } from './types'

function loadLS<T>(key: string, fallback: T): T {
  try {
    const s = localStorage.getItem(key)
    return s ? (JSON.parse(s) as T) : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [gastosFixos, setGastosFixos] = useState<GastoFixo[]>(() => loadLS('fd-fixos', gastosFixosData))
  const [gastosSuperfluos, setGastosSuperfluos] = useState<GastoSuperfluos[]>(() => loadLS('fd-superfluos', gastosSuperfluosData))
  const [investimentos, setInvestimentos] = useState<Investimento[]>(() => loadLS('fd-invest', investimentosData))
  const [receita, setReceita] = useState<number>(() => loadLS('fd-receita', receitaMensal))
  const [limite, setLimite] = useState<number>(() => loadLS('fd-limite', limiteTotalSuperfluos))

  useEffect(() => { localStorage.setItem('fd-fixos', JSON.stringify(gastosFixos)) }, [gastosFixos])
  useEffect(() => { localStorage.setItem('fd-superfluos', JSON.stringify(gastosSuperfluos)) }, [gastosSuperfluos])
  useEffect(() => { localStorage.setItem('fd-invest', JSON.stringify(investimentos)) }, [investimentos])
  useEffect(() => { localStorage.setItem('fd-receita', JSON.stringify(receita)) }, [receita])
  useEffect(() => { localStorage.setItem('fd-limite', JSON.stringify(limite)) }, [limite])

  // Modal states
  const [modalFixo, setModalFixo] = useState<{ open: boolean; item?: GastoFixo }>({ open: false })
  const [modalSup, setModalSup] = useState<{ open: boolean; item?: GastoSuperfluos }>({ open: false })
  const [modalInv, setModalInv] = useState<{ open: boolean; item?: Investimento }>({ open: false })
  const [modalCfg, setModalCfg] = useState(false)

  // Gastos Fixos CRUD
  const addGastoFixo    = (d: Omit<GastoFixo, 'id'>) => setGastosFixos(p => [...p, { ...d, id: Date.now().toString() }])
  const updateGastoFixo = (id: string, d: Omit<GastoFixo, 'id'>) => setGastosFixos(p => p.map(g => g.id === id ? { id, ...d } : g))
  const deleteGastoFixo = (id: string) => setGastosFixos(p => p.filter(g => g.id !== id))
  const toggleGasto     = (id: string) => setGastosFixos(p => p.map(g => g.id === id ? { ...g, status: g.status === 'pago' ? 'pendente' : 'pago' } : g))

  // Gastos Supérfluos CRUD
  const addGastoSup    = (d: GastoSuperfluos) => setGastosSuperfluos(p => [...p, d])
  const updateGastoSup = (oldCat: string, d: GastoSuperfluos) => setGastosSuperfluos(p => p.map(g => g.categoria === oldCat ? d : g))
  const deleteGastoSup = (cat: string) => setGastosSuperfluos(p => p.filter(g => g.categoria !== cat))

  // Investimentos CRUD
  const addInvest    = (d: Investimento) => setInvestimentos(p => [...p, d])
  const updateInvest = (tipo: string, d: Investimento) => setInvestimentos(p => p.map(i => i.tipo === tipo ? d : i))
  const deleteInvest = (tipo: string) => setInvestimentos(p => p.filter(i => i.tipo !== tipo))

  // Derived
  const totalFixos      = gastosFixos.reduce((s, g) => s + g.valor, 0)
  const totalSuperfluos = gastosSuperfluos.reduce((s, g) => s + g.valor, 0)
  const totalInvestido  = investimentos.reduce((s, i) => s + i.valor, 0)
  const totalGastos     = totalFixos + totalSuperfluos
  const saldoLivre      = receita - totalGastos

  return (
    <div className="min-h-screen text-slate-100">
      <Header onConfigClick={() => setModalCfg(true)} />

      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8 space-y-6">
        <KPICards receita={receita} totalGastos={totalGastos} saldoLivre={saldoLivre} totalInvestido={totalInvestido} />

        <EvolucaoChart />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-7">
            <GastosFixos
              gastos={gastosFixos}
              receita={receita}
              onAdd={() => setModalFixo({ open: true })}
              onEdit={item => setModalFixo({ open: true, item })}
              onToggle={toggleGasto}
            />
          </div>
          <div className="xl:col-span-5">
            <GastosSuperfluos
              gastos={gastosSuperfluos}
              limite={limite}
              onAdd={() => setModalSup({ open: true })}
              onEdit={item => setModalSup({ open: true, item })}
            />
          </div>
        </div>

        <Investimentos
          investimentos={investimentos}
          meta={metaPatrimonio}
          onAdd={() => setModalInv({ open: true })}
          onEdit={item => setModalInv({ open: true, item })}
        />

        <p className="text-center text-[11px] text-slate-700 pb-4">
          FinDash · Dados salvos localmente no seu navegador · Abril 2026
        </p>
      </main>

      {/* Modals */}
      <ModalGastoFixo
        open={modalFixo.open}
        item={modalFixo.item}
        onClose={() => setModalFixo({ open: false })}
        onSave={d => modalFixo.item ? updateGastoFixo(modalFixo.item.id, d) : addGastoFixo(d)}
        onDelete={deleteGastoFixo}
      />
      <ModalGastoSuperfluos
        open={modalSup.open}
        item={modalSup.item}
        onClose={() => setModalSup({ open: false })}
        onSave={d => modalSup.item ? updateGastoSup(modalSup.item.categoria, d) : addGastoSup(d)}
        onDelete={deleteGastoSup}
      />
      <ModalInvestimento
        open={modalInv.open}
        item={modalInv.item}
        onClose={() => setModalInv({ open: false })}
        onSave={d => modalInv.item ? updateInvest(modalInv.item.tipo, d) : addInvest(d)}
        onDelete={deleteInvest}
      />
      <ModalConfig
        open={modalCfg}
        receita={receita}
        limite={limite}
        onClose={() => setModalCfg(false)}
        onSave={(r, l) => { setReceita(r); setLimite(l) }}
      />
    </div>
  )
}

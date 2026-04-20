import { useState, useEffect } from 'react'
import Modal from './Modal'
import type { Investimento } from '../types'
import { formatCurrency } from '../utils/format'

interface Props {
  open: boolean
  item?: Investimento
  onClose: () => void
  onSave: (data: Investimento) => void
  onDelete?: (tipo: string) => void
}

const CORES = ['#3B82F6', '#8B5CF6', '#10B981', '#EF4444', '#F59E0B', '#F97316', '#EC4899', '#06B6D4']
const INPUT = 'w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors'
const LABEL = 'block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5'

export default function ModalInvestimento({ open, item, onClose, onSave, onDelete }: Props) {
  const [f, setF] = useState({ tipo: '', valor: '', rentabilidade: '', cor: '#3B82F6' })

  useEffect(() => {
    if (open) {
      setF({
        tipo: item?.tipo ?? '',
        valor: item ? String(item.valor) : '',
        rentabilidade: item ? String(item.rentabilidade) : '',
        cor: item?.cor ?? '#3B82F6',
      })
    }
  }, [open, item])

  const rendimentoCalc = (parseFloat(f.valor) || 0) * (parseFloat(f.rentabilidade) || 0) / 100

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const valor = parseFloat(f.valor) || 0
    const rentabilidade = parseFloat(f.rentabilidade) || 0
    onSave({ tipo: f.tipo, valor, rentabilidade, rendimento: valor * rentabilidade / 100, cor: f.cor })
    onClose()
  }

  return (
    <Modal open={open} title={item ? 'Editar Investimento' : 'Novo Investimento'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className={LABEL}>Tipo / Nome</label>
          <input required value={f.tipo} onChange={e => setF(p => ({ ...p, tipo: e.target.value }))} placeholder="ex: Tesouro Direto" disabled={!!item} className={`${INPUT} disabled:opacity-50 disabled:cursor-not-allowed`} />
        </div>

        <div>
          <label className={LABEL}>Cor</label>
          <div className="flex gap-2 flex-wrap mt-1">
            {CORES.map(c => (
              <button
                key={c} type="button"
                onClick={() => setF(p => ({ ...p, cor: c }))}
                className={`w-7 h-7 rounded-full transition-all ${f.cor === c ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110' : 'hover:scale-105'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL}>Valor investido (R$)</label>
            <input required type="number" min={0} step={0.01} value={f.valor} onChange={e => setF(p => ({ ...p, valor: e.target.value }))} placeholder="0,00" className={INPUT} />
          </div>
          <div>
            <label className={LABEL}>Rentabilidade (%)</label>
            <input required type="number" step={0.01} value={f.rentabilidade} onChange={e => setF(p => ({ ...p, rentabilidade: e.target.value }))} placeholder="ex: 5.2" className={INPUT} />
          </div>
        </div>

        {/* Rendimento calculado */}
        <div className="bg-slate-800/50 border border-slate-700/40 rounded-xl p-4 text-center">
          <p className="text-[11px] text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">Rendimento calculado</p>
          <p className={`text-[22px] font-bold tracking-tight ${rendimentoCalc >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {rendimentoCalc >= 0 ? '+' : ''}{formatCurrency(rendimentoCalc)}
          </p>
        </div>

        <div className={`flex gap-3 pt-1 ${item ? 'justify-between' : 'justify-end'}`}>
          {item && onDelete && (
            <button type="button" onClick={() => { onDelete(item.tipo); onClose() }} className="px-4 py-2 text-[13px] font-medium text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
              Excluir
            </button>
          )}
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-[13px] font-medium text-slate-400 hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
            <button type="submit" className="px-5 py-2 text-[13px] font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors">{item ? 'Salvar' : 'Adicionar'}</button>
          </div>
        </div>
      </form>
    </Modal>
  )
}

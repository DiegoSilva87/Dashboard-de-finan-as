import { useState, useEffect } from 'react'
import Modal from './Modal'
import type { GastoFixo } from '../types'

interface Props {
  open: boolean
  item?: GastoFixo
  onClose: () => void
  onSave: (data: Omit<GastoFixo, 'id'>) => void
  onDelete?: (id: string) => void
}

const CATS = ['Moradia', 'Utilidades', 'Saúde', 'Entretenimento', 'Transporte', 'Educação', 'Alimentação', 'Outros']
const INPUT = 'w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors'
const LABEL = 'block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5'

export default function ModalGastoFixo({ open, item, onClose, onSave, onDelete }: Props) {
  const [f, setF] = useState({ nome: '', categoria: 'Moradia', valor: '', vencimento: '', icone: '💳', status: 'pendente' as 'pago' | 'pendente' })

  useEffect(() => {
    if (open) {
      setF({
        nome: item?.nome ?? '',
        categoria: item?.categoria ?? 'Moradia',
        valor: item ? String(item.valor) : '',
        vencimento: item ? String(item.vencimento) : '',
        icone: item?.icone ?? '💳',
        status: item?.status ?? 'pendente',
      })
    }
  }, [open, item])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSave({ nome: f.nome, categoria: f.categoria, valor: parseFloat(f.valor) || 0, vencimento: parseInt(f.vencimento) || 1, icone: f.icone, status: f.status })
    onClose()
  }

  return (
    <Modal open={open} title={item ? 'Editar Gasto Fixo' : 'Novo Gasto Fixo'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">

        <div className="flex gap-3">
          <div className="shrink-0">
            <label className={LABEL}>Ícone</label>
            <input
              value={f.icone}
              onChange={e => setF(p => ({ ...p, icone: e.target.value }))}
              className="w-14 bg-slate-800 border border-slate-700 rounded-lg py-2.5 text-xl text-center focus:outline-none focus:border-indigo-500"
              maxLength={2}
            />
          </div>
          <div className="flex-1">
            <label className={LABEL}>Nome</label>
            <input required value={f.nome} onChange={e => setF(p => ({ ...p, nome: e.target.value }))} placeholder="ex: Aluguel" className={INPUT} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL}>Categoria</label>
            <select value={f.categoria} onChange={e => setF(p => ({ ...p, categoria: e.target.value }))} className={INPUT}>
              {CATS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className={LABEL}>Status</label>
            <select value={f.status} onChange={e => setF(p => ({ ...p, status: e.target.value as 'pago' | 'pendente' }))} className={INPUT}>
              <option value="pago">✅ Pago</option>
              <option value="pendente">⏳ Pendente</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL}>Valor (R$)</label>
            <input required type="number" min={0} step={0.01} value={f.valor} onChange={e => setF(p => ({ ...p, valor: e.target.value }))} placeholder="0,00" className={INPUT} />
          </div>
          <div>
            <label className={LABEL}>Vencimento (dia)</label>
            <input required type="number" min={1} max={31} value={f.vencimento} onChange={e => setF(p => ({ ...p, vencimento: e.target.value }))} placeholder="Ex: 5" className={INPUT} />
          </div>
        </div>

        <div className={`flex gap-3 pt-1 ${item ? 'justify-between' : 'justify-end'}`}>
          {item && onDelete && (
            <button type="button" onClick={() => { onDelete(item.id); onClose() }} className="px-4 py-2 text-[13px] font-medium text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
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

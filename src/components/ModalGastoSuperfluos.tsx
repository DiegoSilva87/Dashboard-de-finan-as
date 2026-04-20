import { useState, useEffect } from 'react'
import Modal from './Modal'
import type { GastoSuperfluos } from '../types'

interface Props {
  open: boolean
  item?: GastoSuperfluos
  onClose: () => void
  onSave: (data: GastoSuperfluos) => void
  onDelete?: (categoria: string) => void
}

const CORES = ['#F97316', '#8B5CF6', '#3B82F6', '#10B981', '#EF4444', '#F59E0B', '#EC4899', '#06B6D4', '#84CC16', '#6B7280']
const INPUT = 'w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors'
const LABEL = 'block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5'

export default function ModalGastoSuperfluos({ open, item, onClose, onSave, onDelete }: Props) {
  const [f, setF] = useState({ categoria: '', valor: '', limite: '', icone: '💳', cor: '#3B82F6' })

  useEffect(() => {
    if (open) {
      setF({
        categoria: item?.categoria ?? '',
        valor: item ? String(item.valor) : '',
        limite: item ? String(item.limite) : '',
        icone: item?.icone ?? '💳',
        cor: item?.cor ?? '#3B82F6',
      })
    }
  }, [open, item])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSave({ categoria: f.categoria, valor: parseFloat(f.valor) || 0, limite: parseFloat(f.limite) || 0, icone: f.icone, cor: f.cor })
    onClose()
  }

  return (
    <Modal open={open} title={item ? 'Editar Categoria' : 'Nova Categoria'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">

        <div className="flex gap-3">
          <div className="shrink-0">
            <label className={LABEL}>Ícone</label>
            <input value={f.icone} onChange={e => setF(p => ({ ...p, icone: e.target.value }))} className="w-14 bg-slate-800 border border-slate-700 rounded-lg py-2.5 text-xl text-center focus:outline-none focus:border-indigo-500" maxLength={2} />
          </div>
          <div className="flex-1">
            <label className={LABEL}>Categoria</label>
            <input required value={f.categoria} onChange={e => setF(p => ({ ...p, categoria: e.target.value }))} placeholder="ex: Delivery" disabled={!!item} className={`${INPUT} disabled:opacity-50 disabled:cursor-not-allowed`} />
          </div>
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
            <label className={LABEL}>Gasto atual (R$)</label>
            <input required type="number" min={0} step={0.01} value={f.valor} onChange={e => setF(p => ({ ...p, valor: e.target.value }))} placeholder="0,00" className={INPUT} />
          </div>
          <div>
            <label className={LABEL}>Limite mensal (R$)</label>
            <input required type="number" min={0} step={0.01} value={f.limite} onChange={e => setF(p => ({ ...p, limite: e.target.value }))} placeholder="300,00" className={INPUT} />
          </div>
        </div>

        <div className={`flex gap-3 pt-1 ${item ? 'justify-between' : 'justify-end'}`}>
          {item && onDelete && (
            <button type="button" onClick={() => { onDelete(item.categoria); onClose() }} className="px-4 py-2 text-[13px] font-medium text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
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

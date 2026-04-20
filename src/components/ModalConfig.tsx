import { useState, useEffect } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import Modal from './Modal'

interface Props {
  open: boolean
  receita: number
  limite: number
  onClose: () => void
  onSave: (receita: number, limite: number) => void
}

const INPUT = 'w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors'
const LABEL = 'block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5'

export default function ModalConfig({ open, receita, limite, onClose, onSave }: Props) {
  const [f, setF] = useState({ receita: '', limite: '' })

  useEffect(() => {
    if (open) setF({ receita: String(receita), limite: String(limite) })
  }, [open, receita, limite])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSave(parseFloat(f.receita) || 0, parseFloat(f.limite) || 0)
    onClose()
  }

  return (
    <Modal open={open} title="Configurações do Orçamento" onClose={onClose} size="sm">
      <form onSubmit={handleSubmit} className="space-y-4">

        <div className="flex items-center gap-2.5 mb-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
          <SlidersHorizontal size={14} className="text-indigo-400 shrink-0" />
          <p className="text-[12px] text-slate-400">Ajuste sua receita e o limite de gastos supérfluos. Os dados são salvos automaticamente.</p>
        </div>

        <div>
          <label className={LABEL}>Receita mensal (R$)</label>
          <input required type="number" min={0} step={0.01} value={f.receita} onChange={e => setF(p => ({ ...p, receita: e.target.value }))} placeholder="8000,00" className={INPUT} />
        </div>

        <div>
          <label className={LABEL}>Limite de gastos supérfluos (R$)</label>
          <input required type="number" min={0} step={0.01} value={f.limite} onChange={e => setF(p => ({ ...p, limite: e.target.value }))} placeholder="1500,00" className={INPUT} />
        </div>

        <div className="flex gap-2 pt-1 justify-end">
          <button type="button" onClick={onClose} className="px-4 py-2 text-[13px] font-medium text-slate-400 hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="submit" className="px-5 py-2 text-[13px] font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors">Salvar</button>
        </div>
      </form>
    </Modal>
  )
}

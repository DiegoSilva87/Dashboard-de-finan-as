import { TrendingUp, Bell, Settings, Calendar } from 'lucide-react'

interface Props {
  onConfigClick: () => void
}

export default function Header({ onConfigClick }: Props) {
  return (
    <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <TrendingUp size={17} className="text-white" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold text-slate-100 leading-none tracking-tight">FinDash</h1>
            <p className="text-[11px] text-slate-500 mt-0.5">Gestão Financeira Pessoal</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 text-sm text-slate-400 bg-slate-800/60 px-4 py-2 rounded-full border border-slate-700/50">
          <Calendar size={13} className="text-indigo-400" />
          <span className="text-xs font-medium">Abril 2026</span>
        </div>

        <div className="flex items-center gap-2">
          <button className="relative p-2 text-slate-500 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-all">
            <Bell size={17} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full ring-2 ring-slate-900" />
          </button>
          <button
            onClick={onConfigClick}
            title="Configurações do orçamento"
            className="p-2 text-slate-500 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-all"
          >
            <Settings size={17} />
          </button>
          <div className="flex items-center gap-2.5 ml-2 pl-3 border-l border-slate-800">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-full flex items-center justify-center text-[11px] font-bold text-white shadow-lg shadow-indigo-500/20">
              DS
            </div>
            <span className="hidden md:block text-[13px] font-medium text-slate-300">Diego Silva</span>
          </div>
        </div>

      </div>
    </header>
  )
}

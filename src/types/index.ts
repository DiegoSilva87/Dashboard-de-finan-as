export interface GastoFixo {
  id: string
  nome: string
  categoria: string
  valor: number
  status: 'pago' | 'pendente'
  vencimento: number
  icone: string
}

export interface GastoSuperfluos {
  categoria: string
  valor: number
  limite: number
  cor: string
  icone: string
}

export interface Investimento {
  tipo: string
  valor: number
  rentabilidade: number
  rendimento: number
  cor: string
}

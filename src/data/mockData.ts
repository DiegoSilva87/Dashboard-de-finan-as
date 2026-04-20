import type { GastoFixo, GastoSuperfluos, Investimento } from '../types'

export const gastosFixosData: GastoFixo[] = [
  { id: '1', nome: 'Aluguel',          categoria: 'Moradia',         valor: 1800, status: 'pago',     vencimento: 5,  icone: '🏠' },
  { id: '2', nome: 'Condomínio',        categoria: 'Moradia',         valor: 380,  status: 'pago',     vencimento: 10, icone: '🏢' },
  { id: '3', nome: 'Internet',          categoria: 'Utilidades',      valor: 120,  status: 'pago',     vencimento: 15, icone: '📡' },
  { id: '4', nome: 'Energia Elétrica',  categoria: 'Utilidades',      valor: 230,  status: 'pendente', vencimento: 22, icone: '⚡' },
  { id: '5', nome: 'Plano de Saúde',    categoria: 'Saúde',           valor: 450,  status: 'pago',     vencimento: 1,  icone: '🏥' },
  { id: '6', nome: 'Academia',          categoria: 'Saúde',           valor: 110,  status: 'pendente', vencimento: 25, icone: '💪' },
  { id: '7', nome: 'Streaming',         categoria: 'Entretenimento',  valor: 75,   status: 'pago',     vencimento: 12, icone: '📺' },
]

export const gastosSuperfluosData: GastoSuperfluos[] = [
  { categoria: 'Delivery',        valor: 480, limite: 300, cor: '#F97316', icone: '🛵' },
  { categoria: 'Lazer',           valor: 320, limite: 400, cor: '#8B5CF6', icone: '🎮' },
  { categoria: 'Compras Online',  valor: 650, limite: 500, cor: '#3B82F6', icone: '🛍️' },
  { categoria: 'Restaurantes',    valor: 280, limite: 350, cor: '#10B981', icone: '🍽️' },
  { categoria: 'Outros',          valor: 190, limite: 200, cor: '#6B7280', icone: '💳' },
]

export const investimentosData: Investimento[] = [
  { tipo: 'Tesouro Direto', valor: 12500, rentabilidade: 5.2,  rendimento:  620, cor: '#3B82F6' },
  { tipo: 'CDB',            valor: 8000,  rentabilidade: 6.8,  rendimento:  524, cor: '#8B5CF6' },
  { tipo: 'FIIs',           valor: 15000, rentabilidade: 2.1,  rendimento:  312, cor: '#10B981' },
  { tipo: 'Ações',          valor: 7500,  rentabilidade: -3.4, rendimento: -258, cor: '#EF4444' },
]

export const historicoMensal = [
  { mes: 'Nov/25', receita: 7500, gastos: 4800, patrimonio: 35000 },
  { mes: 'Dez/25', receita: 9200, gastos: 5600, patrimonio: 37200 },
  { mes: 'Jan/26', receita: 8000, gastos: 4900, patrimonio: 38800 },
  { mes: 'Fev/26', receita: 8000, gastos: 5200, patrimonio: 40500 },
  { mes: 'Mar/26', receita: 8000, gastos: 4700, patrimonio: 41800 },
  { mes: 'Abr/26', receita: 8000, gastos: 5085, patrimonio: 43000 },
]

export const receitaMensal = 8000
export const limiteTotalSuperfluos = 1500
export const metaPatrimonio = 50000

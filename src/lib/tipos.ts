export type RegraArredondamento = 'exato' | '15min' | '30min'
export interface PerfilEmissor { nome: string; documento: string; email: string; pix: string; banco: string; metaDiariaHoras: number }
export interface Cliente { id: string; nome: string; documento: string; email: string; responsavel: string; prazoDias: number }
export interface Projeto { id: string; clienteId: string; nome: string; valorHora: number; orcamentoHoras: number; arquivado: boolean }
export interface RegistroHora { id: string; projetoId: string; clienteId: string; descricao: string; tags: string[]; faturavel: boolean; inicioISO: string; fimISO: string; duracaoSegundos: number; faturaId: string | null }
export interface SessaoCronometroAtiva { projetoId: string; descricao: string; tags: string[]; faturavel: boolean; inicioISO: string; iniciadoEm: number | null; acumuladoMs: number; pausado: boolean; pausadoEm?: number | null }
export type StatusFatura = 'rascunho' | 'emitida' | 'paga' | 'cancelada'
export interface ItemFatura { registroId: string; descricao: string; projetoNome: string; duracaoSegundos: number; valorHora: number; valor: number }
export interface Fatura { id: string; numero: string; clienteId: string; status: StatusFatura; emitidaEm: string; venceEm: string; registroIds: string[]; itens: ItemFatura[]; subtotal: number; desconto: number; impostoPercentual: number; total: number; observacoes: string; emissor: PerfilEmissor }
export interface ConfigIA { apiKey: string; baseUrl: string; model: string }
export interface EstadoBilling { perfil: PerfilEmissor; clientes: Cliente[]; projetos: Projeto[]; registros: RegistroHora[]; sessao: SessaoCronometroAtiva | null; faturas: Fatura[]; regra: RegraArredondamento; configIA: ConfigIA }

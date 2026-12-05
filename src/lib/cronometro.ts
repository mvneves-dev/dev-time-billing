import type { RegistroHora, SessaoCronometroAtiva } from './tipos'

export function iniciarSessao(projetoId: string, descricao: string, faturavel: boolean, tags: string[] = [], agora = Date.now()): SessaoCronometroAtiva {
  return { projetoId, descricao, faturavel, tags, inicioISO: new Date(agora).toISOString(), iniciadoEm: agora, acumuladoMs: 0, pausado: false }
}
export function pausarSessao(sessao: SessaoCronometroAtiva, agora = Date.now()): SessaoCronometroAtiva {
  return { ...sessao, acumuladoMs: sessao.acumuladoMs + (sessao.iniciadoEm === null ? 0 : Math.max(0, agora - sessao.iniciadoEm)), iniciadoEm: null, pausado: true, pausadoEm: agora }
}
export function retomarSessao(sessao: SessaoCronometroAtiva, agora = Date.now()): SessaoCronometroAtiva { return { ...sessao, iniciadoEm: agora, pausado: false, pausadoEm: null } }
export function calcularDuracaoAtualMs(sessao: SessaoCronometroAtiva, agora = Date.now()): number { return sessao.acumuladoMs + (sessao.pausado || !sessao.iniciadoEm ? 0 : Math.max(0, agora - sessao.iniciadoEm)) }
export function encerrarSessaoParaRegistro(sessao: SessaoCronometroAtiva, clienteId: string, agora = Date.now()): RegistroHora {
  const fim = sessao.pausado ? sessao.pausadoEm ?? agora : agora
  const duracaoSegundos = Math.floor(calcularDuracaoAtualMs(sessao, agora) / 1000)
  if (duracaoSegundos < 1) throw new Error('A duração mínima para registrar é de um segundo.')
  return { id: gerarId(), projetoId: sessao.projetoId, clienteId, descricao: sessao.descricao.trim(), tags: sessao.tags, faturavel: sessao.faturavel, inicioISO: sessao.inicioISO, fimISO: new Date(fim).toISOString(), duracaoSegundos, faturaId: null }
}
function gerarId(): string { return crypto.randomUUID() }

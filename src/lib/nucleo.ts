import type { EstadoBilling } from './tipos'
import { criarEstadoExemplo } from './exemplos'

const PREFIXO = 'app:dev-time-billing:'
const CHAVE = `${PREFIXO}estado`
export function carregarEstado(): EstadoBilling { try { const raw = localStorage.getItem(CHAVE); if (raw) { const v: unknown = JSON.parse(raw); if (validarEstado(v)) return v } } catch { /* dados inválidos são substituídos por uma base operacional */ } const inicial = criarEstadoExemplo(); salvarEstado(inicial); return inicial }
export function salvarEstado(estado: EstadoBilling): void { localStorage.setItem(CHAVE, JSON.stringify(estado)) }
export function assinarEstado(callback: (estado: EstadoBilling) => void): () => void { const listener = (event: StorageEvent): void => { if (event.key === CHAVE && event.newValue) { try { const value: unknown = JSON.parse(event.newValue); if (validarEstado(value)) callback(value) } catch { /* ignora escrita inválida de outra aba */ } } }; window.addEventListener('storage', listener); return () => window.removeEventListener('storage', listener) }
export function exportarBackup(estado: EstadoBilling): void { const blob = new Blob([JSON.stringify(estado, null, 2)], { type: 'application/json' }); baixar(blob, `dev-time-billing-backup-${new Date().toISOString().slice(0,10)}.json`) }
export async function importarBackup(file: File): Promise<EstadoBilling> { const value: unknown = JSON.parse(await file.text()); if (!validarEstado(value)) throw new Error('O arquivo não corresponde a um backup válido do Dev Time Billing.'); return value }
function validarEstado(value: unknown): value is EstadoBilling { if (!value || typeof value !== 'object') return false; const v = value as Partial<EstadoBilling>; return !!v.perfil && Array.isArray(v.clientes) && Array.isArray(v.projetos) && Array.isArray(v.registros) && Array.isArray(v.faturas) && ['exato','15min','30min'].includes(String(v.regra)) }
export function formatarMoeda(valor: number): string { return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(valor) }
export function formatarDuracaoHMS(segundos: number): string { const n = Math.max(0, Math.floor(segundos)); return [Math.floor(n/3600),Math.floor(n%3600/60),n%60].map(x=>String(x).padStart(2,'0')).join(':') }
export function formatarHorasCurtas(segundos: number): string { const h = segundos/3600; return `${new Intl.NumberFormat('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1}).format(h)} h` }
export function formatarData(valor: string): string { return new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(valor)) }
export function gerarId(): string { return crypto.randomUUID() }
export function baixar(blob: Blob, nome: string): void { const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=nome; a.click(); URL.revokeObjectURL(url) }

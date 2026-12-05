import { useEffect, useState } from 'react'
import { Sidebar, type Tela } from './components/Sidebar'
import { ModalApi } from './components/ModalApi'
import { Botao } from './components/Ui'
import { Cronometro } from './telas/Cronometro'
import { RegistrosHoras } from './telas/RegistrosHoras'
import { ProjetosClientes } from './telas/ProjetosClientes'
import { Faturas } from './telas/Faturas'
import type { EstadoBilling, RegraArredondamento } from './lib/tipos'
import { assinarEstado, carregarEstado, salvarEstado } from './lib/nucleo'
import { calcularDuracaoAtualMs } from './lib/cronometro'
import { criarEstadoExemplo } from './lib/exemplos'

export default function App(){
 const [estado,setEstado]=useState<EstadoBilling>(()=>carregarEstado());const [tela,setTela]=useState<Tela>('cronometro');const [agora,setAgora]=useState(Date.now());const [api,setApi]=useState(false);const [aviso,setAviso]=useState('');const segundos=estado.sessao?Math.floor(calcularDuracaoAtualMs(estado.sessao,agora)/1000):0
 function atualizar(fn:(e:EstadoBilling)=>EstadoBilling):void{setEstado(current=>{const next=fn(current);salvarEstado(next);return next})}
 function notificar(s:string):void{setAviso(s);window.setTimeout(()=>setAviso(''),3500)}
 useEffect(()=>{const id=window.setInterval(()=>setAgora(Date.now()),250);return()=>window.clearInterval(id)},[])
 useEffect(()=>assinarEstado(setEstado),[])
 useEffect(()=>{if(estado.sessao&&!estado.sessao.pausado){const hms=[Math.floor(segundos/3600),Math.floor(segundos%3600/60),segundos%60].map(n=>String(n).padStart(2,'0')).join(':');document.title=`[${hms}] Dev Time Billing`}else document.title='Dev Time Billing'},[estado.sessao,segundos])
 function reset():void{if(window.confirm('Restaurar os dados de exemplo? Os dados locais atuais serão substituídos.')){const next=criarEstadoExemplo();atualizar(()=>next);setTela('cronometro');notificar('Dados de exemplo restaurados.')}}
 const comuns={estado,atualizar,notificar,navegar:setTela}
 return <div className="flex h-full overflow-hidden bg-[var(--bg-app)]"><Sidebar estado={estado} tela={tela} navegar={setTela} segundos={segundos} regra={estado.regra} onRegra={(regra:RegraArredondamento)=>atualizar(e=>({...e,regra}))} abrirIA={()=>setApi(true)} restaurar={reset} onRestaurar={setEstado}/><main className="min-w-0 flex-1 overflow-hidden pt-10 lg:pt-0">{tela==='cronometro'&&<Cronometro {...comuns}/ >}{tela==='registros'&&<RegistrosHoras {...comuns}/ >}{tela==='projetos'&&<ProjetosClientes {...comuns}/ >}{tela==='faturas'&&<Faturas {...comuns}/ >}</main>{aviso&&<div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3"><span>{aviso}</span><Botao onClick={()=>setAviso('')}>Fechar</Botao></div>}{api&&<ModalApi config={estado.configIA} salvar={configIA=>atualizar(e=>({...e,configIA}))} fechar={()=>setApi(false)}/>}</div>
}

import express from 'express';import {randomUUID} from 'node:crypto';
const app=express();app.use(express.json({limit:'1mb'}));app.use((req,res,next)=>{res.set('Cache-Control','no-store');next()});
export function validar(d){const nome=String(d?.nome??'').trim(),email=String(d?.email??'').trim(),telefone=String(d?.telefone??'').trim(),status=d?.status??'ativo';if(!nome||!/^\S+@\S+\.\S+$/.test(email)||!['ativo','inativo'].includes(status))throw Error('Dados inválidos');return {nome,email,telefone,status};}
function registros(b){if(!Array.isArray(b?.clientes))throw Error('Informe clientes como array');return b.clientes.map(c=>{if(typeof c?.id!=='string'||!c.id)throw Error('ID inválido');return {id:c.id,...validar(c)}})}
function localizar(lista,id){const c=lista.find(c=>c.id===id);if(!c)throw Object.assign(Error('Cliente não encontrado'),{status:404});return c}
export function processar(acao,b){const lista=registros(b);switch(acao){
case 'criar':{const cliente={id:randomUUID(),...validar(b.dados)};return {cliente,clientes:[...lista,cliente]}}
case 'listar':return {clientes:lista.filter(c=>(!b.status||b.status==='todos'||c.status===b.status)&&[c.nome,c.email,c.telefone].some(v=>v.toLowerCase().includes(String(b.busca??'').toLowerCase())))};
case 'consultar':return {cliente:localizar(lista,b.id)};
case 'editar':{localizar(lista,b.id);const cliente={id:b.id,...validar(b.dados)};return {cliente,clientes:lista.map(c=>c.id===b.id?cliente:c)}}
case 'excluir':localizar(lista,b.id);return {clientes:lista.filter(c=>c.id!==b.id)};
case 'status':{const c=localizar(lista,b.id);return processar('editar',{clientes:lista,id:b.id,dados:{...c,status:b.status}})}
case 'estatisticas':{const ativos=lista.filter(c=>c.status==='ativo').length;return {total:lista.length,ativos,inativos:lista.length-ativos}}
case 'exportar':{const cell=v=>{let s=String(v??'');if(/^[=+@\-\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};return {csv:[['Nome','E-mail','Telefone','Status'],...lista.map(c=>[c.nome,c.email,c.telefone,c.status])].map(row=>row.map(cell).join(';')).join('\r\n')}}
default:throw Error('Operação inválida')}}
app.get('/api/health',(req,res)=>res.json({status:'ok'}));
app.get('/api/clientes',(req,res)=>res.json({servico:'CRUD sem estado',persistencia:'localStorage'}));
app.post('/api/clientes',(req,res)=>{try{res.json(validar(req.body))}catch(e){res.status(400).json({erro:e.message})}});
for(const [method,acao] of [['post','criar'],['post','listar'],['post','consultar'],['put','editar'],['delete','excluir'],['patch','status'],['post','estatisticas'],['post','exportar']])app[method]('/api/clientes/'+acao,(req,res)=>{try{res.status(acao==='criar'?201:200).json(processar(acao,req.body))}catch(e){res.status(e.status||400).json({erro:e.message})}});
export default app;
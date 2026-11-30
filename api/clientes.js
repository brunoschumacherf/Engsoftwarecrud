import express from 'express';
const app=express();app.use(express.json({limit:'100kb'}));
/** Valida e normaliza um cliente sem armazenar dados no servidor. */
export function validar(d){const nome=String(d?.nome??'').trim(),email=String(d?.email??'').trim(),telefone=String(d?.telefone??'').trim(),status=d?.status??'ativo';if(!nome||!/^\S+@\S+\.\S+$/.test(email)||!['ativo','inativo'].includes(status))throw Error('Dados inválidos');return {nome,email,telefone,status};}
app.post('/api/clientes',(req,res)=>{try{res.status(200).json(validar(req.body))}catch(e){res.status(400).json({erro:e.message})}});
app.get('/api/clientes',(req,res)=>res.json({servico:'Validação de clientes',persistencia:'localStorage'}));
export default app;
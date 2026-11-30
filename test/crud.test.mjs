import {test} from 'node:test'; import assert from 'node:assert/strict'; import {CRUD} from '../src/crud.mjs';
function setup(){const m=new Map(); const s={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}; return [new CRUD(s),s];}
const data={nome:'Ana',email:'ana@example.com'};
test('lista vazia',()=>assert.deepEqual(setup()[0].listar(),[]));
test('cadastro e consulta',()=>{const [c]=setup(); const a=c.criar(data); assert.deepEqual(c.listar(),[a]);});
test('edicao',()=>{const [c]=setup();const a=c.criar(data);c.editar(a.id,{...data,nome:'Bia'});assert.equal(c.listar()[0].nome,'Bia');});
test('exclusao',()=>{const [c]=setup();c.excluir(c.criar(data).id);assert.equal(c.listar().length,0);});
test('validacao',()=>assert.throws(()=>setup()[0].criar({nome:'',email:'x'})));
test('persistencia',()=>{const [c,s]=setup();c.criar(data);assert.equal(new CRUD(s).listar().length,1);});
test('id inexistente',()=>assert.throws(()=>setup()[0].excluir('x')));

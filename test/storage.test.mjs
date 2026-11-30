import {test,expect} from 'vitest';import {CRUD} from '../src/crud.mjs';
const dados={nome:'Ana',email:'ana@example.com'};
function setup(){const m=new Map();return new CRUD({getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)})}
test('LOCAL-01 default status',()=>expect(setup().criar(dados).status).toBe('ativo'));
test('LOCAL-02 phone normalization',()=>expect(setup().criar({...dados,telefone:' 123 '}).telefone).toBe('123'));
test('LOCAL-03 invalid status',()=>expect(()=>setup().criar({...dados,status:'x'})).toThrow());
test('LOCAL-04 missing edit ID',()=>expect(()=>setup().editar('x',dados)).toThrow());
test('LOCAL-05 invalid edit preserves data',()=>{const c=setup(),a=c.criar(dados);expect(()=>c.editar(a.id,{...dados,email:'x'})).toThrow();expect(c.listar()).toEqual([a])});
test('LOCAL-06 storage write error',()=>{const c=new CRUD({getItem:()=>null,setItem:()=>{throw Error('Quota exceeded')}});expect(()=>c.criar(dados)).toThrow('Quota exceeded')});
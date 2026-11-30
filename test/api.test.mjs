import {test,expect} from 'vitest';import {validar} from '../api/clientes.js';
test('normaliza cliente',()=>expect(validar({nome:' Ana ',email:'ana@example.com'})).toEqual({nome:'Ana',email:'ana@example.com',telefone:'',status:'ativo'}));
test('rejeita status inválido',()=>expect(()=>validar({nome:'Ana',email:'ana@example.com',status:'x'})).toThrow());
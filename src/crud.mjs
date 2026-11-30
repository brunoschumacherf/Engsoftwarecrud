/** Cadastro de clientes com armazenamento injetável. */
export class CRUD {
 /** @param {Storage} storage Armazenamento compatível com Web Storage. */
 constructor(storage){this.storage=storage;this.key='clientes-v1';}
 /** @returns {Array<{id:string,nome:string,email:string}>} Clientes cadastrados. */
 listar(){return JSON.parse(this.storage.getItem(this.key)||'[]');}
 /** @private @param {Array} lista */
 salvar(lista){this.storage.setItem(this.key,JSON.stringify(lista));}
 /** @private @param {{nome:string,email:string}} dados */
 validar(dados){const nome=dados.nome.trim(),email=dados.email.trim();if(!nome||!/^\S+@\S+\.\S+$/.test(email))throw Error('Informe nome e e-mail válido.');const telefone=String(dados.telefone??'').trim(),status=dados.status??'ativo';if(!['ativo','inativo'].includes(status))throw Error('Status inválido.');return {nome,email,telefone,status};}
 /** @param {{nome:string,email:string}} dados @returns {Object} Cliente criado. */
 criar(dados){const cliente={id:globalThis.crypto.randomUUID(),...this.validar(dados)};this.salvar([...this.listar(),cliente]);return cliente;}
 /** @param {string} id @param {{nome:string,email:string}} dados */
 editar(id,dados){const lista=this.listar();const i=lista.findIndex(c=>c.id===id);if(i<0)throw Error('Cliente não encontrado.');lista[i]={id,...this.validar(dados)};this.salvar(lista);}
 /** @param {string} id Identificador do cliente. */
 excluir(id){const lista=this.listar();if(!lista.some(c=>c.id===id))throw Error('Cliente não encontrado.');this.salvar(lista.filter(c=>c.id!==id));}
}

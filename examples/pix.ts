/**
 * Exemplo de uso. Rode com: npm run example
 */

// Importa a própria biblioteca pelo nome, usando o que foi gerado em dist
import { Key, Pix } from '@klawdyo/pix.js';

// Um exemplo de chave de cada tipo
const keys = {
  cpf: '170.803.140-54',
  cnpj: '38.262.543/0001-50',
  random: '3066362f-020c-4b46-9c1b-4ee3cf8a1bcc',
  email: 'klawdyo@gmail.com',
  phone: '+55 (84) 9 9696-4567',
};

// Troque a chave aqui para testar os outros tipos
const key = keys.phone;

// Dados da cobrança
const pix = new Pix({
  key,
  name: 'Jose Claudio Medeiros de Lima',
  city: 'Assú/RN',
  amount: 12.69,
  zipcode: 59650000,
  txId: '1X2Azzzzzzzz3',
  isUnique: false,
  description: 'Manutenção Mensal',
});

// Gera a linha digitável
const code = pix.code();

// Mostra o tipo da chave, o código e o resultado da validação
console.log('Chave:', Key.parse(key));
console.log(code);
console.log('Válido:', new Pix(code).validate());
// Decodifica o código recebido em campos
console.log(new Pix(code).parse());

// TESTES
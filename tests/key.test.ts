/**
 * Identificação e limpeza das chaves Pix.
 */
import { describe, expect, it } from 'vitest';
import { cleanKey, keyType } from './subject';

// [chave informada, tipo esperado, chave limpa esperada]
const keys: [string, string | undefined, string][] = [
  // CPF
  ['170.803.140-54', 'cpf', '17080314054'],
  ['170803140-54', 'cpf', '17080314054'],
  ['17080314054', 'cpf', '17080314054'],
  ['123.456.789-09', 'cpf', '12345678909'],
  // CNPJ
  ['38.262.543/0001-50', 'cnpj', '38262543000150'],
  ['382625430001-50', 'cnpj', '38262543000150'],
  ['38262543000150', 'cnpj', '38262543000150'],
  ['11.222.333/0001-81', 'cnpj', '11222333000181'],
  // E-mail (nunca é alterado)
  ['klawdyo@gmail.com', 'email', 'klawdyo@gmail.com'],
  ['maria.silva+pix@loja.com.br', 'email', 'maria.silva+pix@loja.com.br'],
  ['joao_123-x@empresa.com', 'email', 'joao_123-x@empresa.com'],
  // Telefone
  ['+5584996964567', 'phone', '+5584996964567'],
  ['+55 (84) 9 9696-4567', 'phone', '+5584996964567'],
  ['+55 (11) 98765-4321', 'phone', '+5511987654321'],
  // Chave aleatória
  ['3066362f-020c-4b46-9c1b-4ee3cf8a1bcc', 'random', '3066362f-020c-4b46-9c1b-4ee3cf8a1bcc'],
  ['123e4567-e89b-12d3-a456-426614174000', 'random', '123e4567-e89b-12d3-a456-426614174000'],
  // Formatos não reconhecidos são mantidos como vieram
  ['123E4567-E89B-12D3-A456-426614174000', undefined, '123E4567-E89B-12D3-A456-426614174000'],
  ['(84) 99996-4567', undefined, '(84) 99996-4567'],
  ['abc', undefined, 'abc'],
  ['', undefined, ''],
];

describe('tipo da chave', () => {
  it.each(keys)('"%s" é do tipo %s', (key, type) => {
    expect(keyType(key)).toBe(type);
  });
});

describe('limpeza da chave', () => {
  it.each(keys)('limpa "%s"', (key, _type, clean) => {
    expect(cleanKey(key)).toBe(clean);
  });
});

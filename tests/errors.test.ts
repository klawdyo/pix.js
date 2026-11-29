/**
 * Validação dos dados de entrada: erros que a biblioteca deve apontar.
 */
import { describe, expect, it } from 'vitest';
import { generate } from './subject';

/** Dados mínimos válidos */
const base = { key: 'klawdyo@gmail.com', name: 'Jose', city: 'Assu', txId: 'ABC123' };

describe('dados inválidos', () => {
  it.each([
    ['sem chave', { key: undefined }, '"PIX Key" is required'],
    ['chave vazia', { key: '' }, '"PIX Key" is required'],
    ['chave nula', { key: null }, '"PIX Key" is required'],
    ['sem txId', { txId: undefined }, '"Reference Label" is required'],
    ['txId vazio', { txId: '' }, '"Reference Label" is required'],
    ['nome vazio', { name: '' }, '"Merchant Name" is required'],
    ['nome só com espaços', { name: '    ' }, '"Merchant Name" is required'],
    ['cidade vazia', { city: '' }, '"Merchant City" is required'],
    ['txId com 26 caracteres', { txId: 'A'.repeat(26) }, 'txId não pode ter mais de 25 caracteres'],
    ['txId com hífen', { txId: 'ABC-123' }, 'txId só permite letras e números'],
    ['txId com barra', { txId: 'ABC/123' }, 'txId só permite letras e números'],
    ['txId com espaço', { txId: 'ABC 123' }, 'txId só permite letras e números'],
    ['txId com acento', { txId: 'AÇÃO1' }, 'txId só permite letras e números'],
    ['txId ***', { txId: '***' }, 'txId só permite letras e números'],
  ])('%s', (_title, override, message) => {
    expect(() => generate({ ...base, ...override })).toThrow(message);
  });
});

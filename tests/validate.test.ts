/**
 * Validação de uma linha digitável (recurso criado na refatoração).
 */
import { describe, expect, it } from 'vitest';
import { Pix } from '../src/pix';
import { payloads } from './fixtures/payloads';
import { checksum } from './helpers';

/** Exemplo publicado no manual do BR Code, do Banco Central */
const OFFICIAL = '00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-4266554400005204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***63041D3D';

/** Acrescenta um CRC correto, para testar apenas o restante da validação */
const sign = (body: string): string => `${body}6304${checksum(`${body}6304`)}`;

/** Corpo do exemplo oficial, sem o campo do CRC */
const BODY = OFFICIAL.slice(0, -8);

describe('validate', () => {
  it('aceita o exemplo oficial do Banco Central', () => {
    expect(new Pix(OFFICIAL).validate()).toBe(true);
  });

  it.each(Object.values(payloads).flat())('aceita o código de referência: $title', ({ expected }) => {
    expect(new Pix(expected).validate()).toBe(true);
  });

  it('aceita o CRC em letras minúsculas', () => {
    expect(new Pix(`${BODY}63041d3d`).validate()).toBe(true);
  });

  it('aceita um Pix dinâmico, que tem URL no lugar da chave', () => {
    const dynamic = sign('00020126360014br.gov.bcb.pix2514exemplo.com/qr5204000053039865802BR5904Jose6004Assu');

    expect(new Pix(dynamic).validate()).toBe(true);
  });

  it.each([
    ['texto vazio', ''],
    ['texto qualquer', 'isso não é um pix'],
    ['CRC errado', `${BODY}63040000`],
    ['valor alterado após gerar o CRC', OFFICIAL.replace('Fulano', 'FULANO')],
    ['código incompleto', OFFICIAL.slice(0, -10)],
    ['sobra de texto no final', `${OFFICIAL}x`],
    ['sem o campo do CRC', BODY],
    ['sem o formato (00)', sign(BODY.slice(6))],
    ['sem a moeda (53)', sign(BODY.replace('5303986', ''))],
    ['moeda diferente do real', sign(BODY.replace('5303986', '5303840'))],
    ['país diferente do Brasil', sign(BODY.replace('5802BR', '5802US'))],
    ['sem o nome (59)', sign(BODY.replace('5913Fulano de Tal', ''))],
    ['sem a cidade (60)', sign(BODY.replace('6008BRASILIA', ''))],
    ['de outro arranjo de pagamento', sign(BODY.replace('br.gov.bcb.pix', 'br.gov.bcb.abc'))],
    ['tamanho de campo errado', sign(BODY.replace('5913', '5912'))],
    ['campo adicional mal formado', sign(BODY.replace('62070503***', '62070509***'))],
    ['campo repetido', sign(`${BODY}5802BR`)],
  ])('rejeita %s', (_title, code) => {
    expect(new Pix(code).validate()).toBe(false);
  });
});

describe('correções em relação à versão 0.9.0', () => {
  /** Dados mínimos válidos */
  const base = { key: 'klawdyo@gmail.com', name: 'Jose', city: 'Assu', txId: 'ABC123' };

  // Antes, o texto "null" era gravado no código
  it.each([
    ['name', '"Merchant Name" is required'],
    ['city', '"Merchant City" is required'],
  ])('exige o campo %s', (field, message) => {
    expect(() => new Pix({ ...base, [field]: undefined }).code()).toThrow(message);
  });

  // Antes: "12,69" virava 12.00, "abc" virava NaN e -1 era aceito
  it.each(['12,69', 'abc', -1, Infinity])('rejeita o valor %s', (amount) => {
    expect(() => new Pix({ ...base, amount }).code()).toThrow('amount precisa ser um número positivo');
  });

  // Antes, o tamanho ficava com 3 dígitos e o código saía corrompido
  it('rejeita um campo com mais de 99 caracteres', () => {
    const data = { ...base, key: `${'a'.repeat(60)}@dominio.com.br`, description: 'd'.repeat(25) };

    expect(() => new Pix(data).code()).toThrow('"Merchant Account Information" não pode ter mais de 99 caracteres');
  });

  // Textos digitados no macOS podem chegar com o acento separado da letra
  it('remove acentos de texto em Unicode decomposto (NFD)', () => {
    const accented = { ...base, name: 'João Conceição', city: 'São José' };
    const decomposed = { ...base, name: accented.name.normalize('NFD'), city: accented.city.normalize('NFD') };

    expect(new Pix(decomposed).code()).toBe(new Pix(accented).code());
  });
});

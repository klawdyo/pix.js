/**
 * Decodificação do Pix e conferência dos tamanhos dos campos em todos os níveis.
 */
import { describe, expect, it } from 'vitest';
import { Pix } from '../src/pix';
import { payloads } from './fixtures/payloads';
import { checksum } from './helpers';
import type { PixData } from '../src/pix';

/** Dados completos de uma cobrança */
const data: PixData = {
  key: '170.803.140-54',
  name: 'João da Conceição',
  city: 'São Paulo',
  txId: 'ABC123',
  amount: 12.5,
  zipcode: '59.650-000',
  description: 'Doação',
  isUnique: true,
};

/** Monta um campo com o tamanho correto */
const field = (id: string, value: string): string => `${id}${String(value.length).padStart(2, '0')}${value}`;

/** Acrescenta um CRC correto, para o erro testado ser apenas o do formato */
const sign = (body: string): string => `${body}6304${checksum(`${body}6304`)}`;

/** Peças de um código mínimo válido, que os testes podem trocar */
const parts = {
  format: field('00', '01'),
  account: field('26', field('00', 'BR.GOV.BCB.PIX') + field('01', 'a@b.com')),
  fixed: `${field('52', '0000')}${field('53', '986')}${field('58', 'BR')}`,
  name: field('59', 'claudio'),
  city: field('60', 'assu'),
  additional: field('62', field('05', 'ABC') + field('50', field('00', 'BR.GOV.BCB.BRCODE'))),
};

/** Junta as peças, trocando as informadas, e assina o resultado */
const build = (change: Partial<typeof parts> = {}): string => sign(Object.values({ ...parts, ...change }).join(''));

describe('parse', () => {
  it('devolve cada campo separado, a partir dos dados do construtor', () => {
    const pix = new Pix(data);

    expect(pix.parse()).toEqual({
      format: '01',
      initiation: '12',
      account: { gui: 'BR.GOV.BCB.PIX', key: '17080314054', description: 'Doacao' },
      category: '0000',
      currency: '986',
      amount: '12.50',
      country: 'BR',
      name: 'Joao da Conceicao',
      city: 'Sao Paulo',
      zipcode: '59650000',
      additional: { txId: 'ABC123', system: { gui: 'BR.GOV.BCB.BRCODE', version: '1.0.0' } },
      crc: pix.code().slice(-4),
    });
  });

  it.each(Object.values(payloads).flat())('lê o mesmo resultado dos dados e do código: $title', ({ input, expected }) => {
    expect(new Pix(expected).parse()).toEqual(new Pix(input as unknown as PixData).parse());
  });

  it('omite os campos que não estão no código', () => {
    const parsed = new Pix(build({ additional: '' })).parse();

    expect(parsed).not.toHaveProperty('amount');
    expect(parsed).not.toHaveProperty('additional');
    expect(parsed.account).not.toHaveProperty('description');
  });

  it('lê a URL de um Pix dinâmico', () => {
    const account = field('26', field('00', 'br.gov.bcb.pix') + field('25', 'exemplo.com/qr'));

    expect(new Pix(build({ account })).parse().account).toEqual({ gui: 'br.gov.bcb.pix', url: 'exemplo.com/qr' });
  });

  it('ignora campos desconhecidos bem formados', () => {
    const parsed = new Pix(build({ city: parts.city + field('80', 'qualquer coisa') })).parse();

    expect(parsed.city).toBe('assu');
    expect(parsed).not.toHaveProperty('80');
  });

  it('devolve a linha digitável recebida em code()', () => {
    expect(new Pix(build()).code()).toBe(build());
  });

  it.each([
    // O campo invade o seguinte, e o erro aparece no próximo cabeçalho
    ['tamanho maior, invadindo o campo seguinte', { name: '5911claudio' }, 'Campo mal formado'],
    ['tamanho maior que o restante do código', { name: '5999claudio' }, 'Campo 59 declara 99 caracteres'],
    ['tamanho menor que o conteúdo', { name: '5904claudio' }, 'Campo mal formado'],
    ['campo obrigatório vazio', { name: '5900' }, '"Merchant Name" is required'],
    ['conta sem chave e sem URL', { account: field('26', field('00', 'BR.GOV.BCB.PIX')) }, 'precisa ter um destes campos'],
    ['valor fixo errado', { format: field('00', '02') }, '"Payload Format Indicator" precisa ser "01"'],
  ])('lança um erro explicando: %s', (_title, change, message) => {
    expect(() => new Pix(build(change)).parse()).toThrow(message);
  });

  it('lança um erro quando o CRC não confere', () => {
    expect(() => new Pix(`${build().slice(0, -4)}0000`).parse()).toThrow('CRC inválido');
  });
});

describe('tamanho dos campos com filhos', () => {
  /** Dois filhos corretos do campo 62: 05 e 50 */
  const txId = field('05', 'ABC');
  const system = field('50', field('00', 'BR.GOV.BCB.BRCODE'));

  /** Soma correta dos tamanhos dos filhos */
  const size = txId.length + system.length;

  it('aceita quando o pai tem exatamente o tamanho dos filhos', () => {
    expect(new Pix(build({ additional: `62${size}${txId}${system}` })).validate()).toBe(true);
  });

  it.each([-5, -1, 1, 5])('rejeita quando o tamanho do pai difere em %i', (difference) => {
    expect(new Pix(build({ additional: `62${size + difference}${txId}${system}` })).validate()).toBe(false);
  });

  it.each([
    ['filho do campo 26', { account: field('26', `${field('00', 'BR.GOV.BCB.PIX')}0108a@b.com`) }],
    ['filho do campo 62', { additional: field('62', '0504ABC') }],
    // A validação anterior não entrava neste nível e aceitava o código
    ['neto, dentro do campo 62 > 50', { additional: field('62', txId + field('50', '0099BR.GOV.BCB.BRCODE')) }],
    ['neto com tamanho menor', { additional: field('62', txId + field('50', '0002BR.GOV.BCB.BRCODE')) }],
  ])('rejeita o tamanho errado em um %s, mesmo com o pai correto', (_title, change) => {
    expect(new Pix(build(change)).validate()).toBe(false);
  });
});

describe('validate a partir dos dados', () => {
  it('aceita dados válidos', () => {
    expect(new Pix(data).validate()).toBe(true);
  });

  it('retorna false, sem lançar erro, para dados inválidos', () => {
    expect(new Pix({ ...data, txId: 'A-1' }).validate()).toBe(false);
  });
});

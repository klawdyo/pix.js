/**
 * Cálculo do CRC16.
 */
import { describe, expect, it } from 'vitest';
import { checksum } from './helpers';
import { crc } from './subject';

describe('CRC16', () => {
  it.each([
    ['12345678', 'A12B'],
    ['123456789', '29B1'], // valor de conferência oficial do CRC16/CCITT-FALSE
    ['', 'FFFF'],
    [
      '00020101021226390014BR.GOV.BCB.PIX0117klawdyo@gmail.com52040000530398654041.005802BR5924Jose Claudio Medeiros de6006AssuRN61085965000062200516SINASEFE-18/20216304',
      'EB13',
    ],
  ])('calcula "%s" como %s', (text, expected) => {
    expect(crc(text)).toBe(expected);
  });

  // Textos variados, incluindo caracteres de mais de um byte em UTF-8
  it.each([
    'a', 'Pix', 'São José', 'Cartório 1º Ofício', '€ 😀', '0'.repeat(500), 'BR.GOV.BCB.PIX'.repeat(20),
  ])('confere com a implementação de referência: %s', (text) => {
    expect(crc(text)).toBe(checksum(text));
  });

  it('confere com a referência em 1000 textos gerados, sempre com 4 caracteres', () => {
    for (let i = 0; i < 1000; i++) {
      const text = `pix-${i}-${'x'.repeat(i % 37)}`;
      expect(crc(text)).toBe(checksum(text));
    }
  });
});

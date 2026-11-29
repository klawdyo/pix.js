/**
 * Conferência independente dos resultados de referência.
 *
 * Comparar apenas com a saída antiga não prova que ela é válida. Aqui cada
 * código é decodificado por um leitor próprio dos testes, sem usar a biblioteca.
 */
import { describe, expect, it } from 'vitest';
import { payloads } from './fixtures/payloads';
import { checksum, parse } from './helpers';
import { generate } from './subject';

// Junta os casos de todos os grupos
const cases = Object.values(payloads).flat();

describe('estrutura do código gerado', () => {
  it.each(cases)('é um BR Code bem formado: $title', ({ input }) => {
    const code = generate(input);
    const fields = parse(code);

    // Campos fixos exigidos pelo padrão
    expect(fields['00']).toBe('01');
    expect(fields['52']).toBe('0000');
    expect(fields['53']).toBe('986');
    expect(fields['58']).toBe('BR');
    expect(parse(fields['26']!)['00']).toBe('BR.GOV.BCB.PIX');

    // Os 4 últimos caracteres são o CRC de todo o restante
    expect(fields['63']).toBe(checksum(code.slice(0, -4)));
  });
});

describe('conteúdo dos campos', () => {
  /** Dados mínimos para gerar um código */
  const base = { key: 'klawdyo@gmail.com', name: 'Jose', city: 'Assu', txId: 'ABC123' };

  it('grava nome, cidade e descrição sem acentos', () => {
    const fields = parse(generate({
      ...base, name: 'João da Conceição', city: 'São José do Rio Preto', description: 'Doação à instituição',
    }));

    expect(fields['59']).toBe('Joao da Conceicao');
    expect(fields['60']).toBe('Sao Jose do Rio');
    expect(parse(fields['26']!)['02']).toBe('Doacao a instituicao');
  });

  it('limita o nome a 25 e a cidade a 15 caracteres', () => {
    const fields = parse(generate({ ...base, name: 'N'.repeat(40), city: 'C'.repeat(40) }));

    expect(fields['59']).toBe('N'.repeat(25));
    expect(fields['60']).toBe('C'.repeat(15));
  });

  it('limita o CEP a 15 dígitos', () => {
    const fields = parse(generate({ ...base, zipcode: '12345678901234567890' }));

    expect(fields['61']).toBe('123456789012345');
  });

  it('omite os campos opcionais não informados', () => {
    const fields = parse(generate(base));

    expect(fields).not.toHaveProperty('01');
    expect(fields).not.toHaveProperty('54');
    expect(fields).not.toHaveProperty('61');
    expect(parse(fields['26']!)).not.toHaveProperty('02');
  });

  it('marca o código de uso único com o valor 12', () => {
    expect(parse(generate({ ...base, isUnique: true }))['01']).toBe('12');
  });

  it('grava o txId e o modelo do sistema de pagamento no campo 62', () => {
    const extra = parse(parse(generate(base))['62']!);
    const system = parse(extra['50']!);

    expect(extra['05']).toBe('ABC123');
    expect(system).toEqual({ '00': 'BR.GOV.BCB.BRCODE', '01': '1.0.0' });
  });

  // Percorre a tabela de acentos inteira do código original, em blocos de até 15
  it.each([
    ['ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎ', 'AAAAAAACEEEEIII'],
    ['ÏÐÑÒÓÔÕÖØÙÚÛÜÝŔ', 'IDNOOOOOOUUUUYR'],
    ['Þßàáâãäåæçèéêëì', 'sBaaaaaaaceeeei'],
    ['íîïðñòóôõöøùúûü', 'iiionoooooouuuu'],
    ['ýþÿŕ', 'ybyr'],
  ])('converte %s em %s', (accented, plain) => {
    expect(parse(generate({ ...base, city: accented }))['60']).toBe(plain);
  });
});

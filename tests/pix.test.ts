/**
 * Testes de referência: a linha digitável deve ser idêntica à do código original.
 */
import { describe, expect, it } from 'vitest';
import { payloads } from './fixtures/payloads';
import { generate } from './subject';

// Um bloco de testes para cada grupo de casos
describe.each(Object.entries(payloads))('%s', (_group, cases) => {
  it.each(cases)('$title', ({ input, expected }) => {
    expect(generate(input)).toBe(expected);
  });
});

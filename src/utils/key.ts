/**
 * Identificação e limpeza das chaves Pix.
 *
 * É o único ponto da biblioteca que conhece os formatos de chave.
 */
import type { KeyInfo, KeyType } from '../pix.interface';

/**
 * Interpreta uma chave Pix.
 */
export class Key {
  /**
   * Formato de cada tipo de chave. A ordem importa: vale o primeiro que combinar.
   */
  private static readonly PATTERNS: [KeyType, RegExp][] = [
    ['email', /@/],
    ['phone', /^\+/],
    ['cpf', /^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/],
    ['cnpj', /^\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}$/],
    ['random', /^[0-9a-f]{4,}-[0-9a-f]{4,}-[0-9a-f]{4,}-[0-9a-f]{4,}-[0-9a-f]{4,}$/],
  ];

  /**
   * Caracteres removidos de cada tipo. Os tipos ausentes não são alterados.
   */
  private static readonly REMOVE: Partial<Record<KeyType, RegExp>> = {
    // CPF e CNPJ aceitam somente números
    cpf: /\D/g,
    cnpj: /\D/g,
    // Telefone aceita números e o sinal de "+"
    phone: /[^+\d]/g,
  };

  /**
   * Identifica o tipo de uma chave e remove a sua formatação.
   *
   * @param key Chave Pix, formatada ou não
   * @returns Chave limpa e o tipo identificado (undefined se não for reconhecido)
   *
   * @example
   * Key.parse('170.803.140-54'); // -> { value: '17080314054', type: 'cpf' }
   */
  static parse(key: string): KeyInfo {
    const text = String(key);

    // Procura o primeiro formato que combina com a chave
    const type = Key.PATTERNS.find(([, pattern]) => pattern.test(text))?.[0];

    // Caracteres a remover, quando o tipo exige limpeza
    const remove = type && Key.REMOVE[type];

    return { value: remove ? text.replace(remove, '') : text, type };
  }
}

/**
 * Funções de uso geral, que não dependem das regras do Pix.
 */

/**
 * Funções utilitárias.
 */
export class Utils {
  /** Letras que a normalização Unicode não separa do "acento" */
  private static readonly SPECIAL = 'ÆæÐðØøÞþß';

  /** Substituta de cada letra de SPECIAL, na mesma posição */
  private static readonly REPLACEMENT = 'AaDoOosbB';

  /**
   * Remove os acentos de um texto.
   *
   * @param value Texto original
   * @returns Texto sem acentos
   */
  static plain(value: string): string {
    return (
      value
        // Separa cada letra do seu acento e apaga os acentos
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        // Recompõe o que não era acento
        .normalize('NFC')
        // Troca as letras que não podem ser separadas
        .replace(/[ÆæÐðØøÞþß]/g, (letter) => Utils.REPLACEMENT.charAt(Utils.SPECIAL.indexOf(letter)))
    );
  }

  /**
   * Remove os acentos, corta no limite e apara os espaços.
   *
   * @param value Texto informado
   * @param max Número máximo de caracteres
   * @returns Texto tratado, ou vazio quando não há valor
   */
  static text(value: string | null | undefined, max: number): string {
    return Utils.plain(String(value || '')).slice(0, max).trim();
  }

  /**
   * Formata um valor em dinheiro com 2 casas decimais.
   *
   * @param value Número, ou texto com ponto como separador decimal
   * @returns Valor formatado, ou vazio quando não há valor (ou é zero)
   * @throws {Error} Quando o valor não é um número positivo
   */
  static amount(value: number | string | null | undefined): string {
    if (!value) return '';

    const number = Number(value);

    // Rejeita textos como "12,69", negativos e infinito
    if (!Number.isFinite(number) || number < 0) {
      throw new Error('amount precisa ser um número positivo, com ponto como separador decimal');
    }

    return number.toFixed(2);
  }
}

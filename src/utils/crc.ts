/**
 * Cálculo do CRC16 usado no último campo do BR Code.
 */

/**
 * CRC16/CCITT-FALSE: polinômio 0x1021 e valor inicial 0xFFFF.
 */
export class CRC {
  /**
   * Calcula o CRC16 de um texto.
   *
   * @param text Texto de entrada, processado como bytes UTF-8
   * @returns CRC com 4 dígitos hexadecimais maiúsculos
   *
   * @example
   * CRC.calc('123456789'); // -> '29B1'
   */
  static calc(text: string): string {
    // Começa com os 16 bits ligados
    let crc = 0xffff;

    // Processa o texto byte a byte
    for (const byte of new TextEncoder().encode(text)) {
      // Coloca o byte na parte alta do registrador
      crc ^= byte << 8;

      // A cada bit: desloca e, se o bit que saiu era 1, aplica o polinômio
      for (let bit = 0; bit < 8; bit++) {
        crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
      }
    }

    // Converte para hexadecimal, completando com zeros à esquerda
    return crc.toString(16).toUpperCase().padStart(4, '0');
  }
}

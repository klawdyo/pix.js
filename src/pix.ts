/**
 * pix.js: geração, leitura e validação do Pix copia e cola (BR Code).
 *
 * @see https://www.bcb.gov.br/content/estabilidadefinanceira/SiteAssets/Manual%20do%20BR%20Code.pdf
 */
import { Fields } from './fields';
import type { PixData, PixParsed } from './pix.interface';
import { CRC } from './utils/crc';

// Reexporta a classe de chaves e os tipos para quem usa a biblioteca
export { Key } from './utils/key';
export type * from './pix.interface';

/**
 * Um Pix, criado a partir dos dados da cobrança ou de uma linha digitável.
 *
 * @example
 * const pix = new Pix({ key: 'klawdyo@gmail.com', name: 'Claudio', city: 'Assu', txId: 'ABC123' });
 * pix.code(); // linha digitável
 * pix.parse().name; // -> 'Claudio'
 *
 * new Pix(codigoRecebido).validate(); // -> true ou false
 */
export class Pix {
  /**
   * Cria um Pix.
   *
   * @param input Dados da cobrança, para gerar um código, ou uma linha digitável já pronta
   */
  constructor(private readonly input: PixData | string) {}

  /**
   * Obtém a linha digitável (Pix copia e cola).
   *
   * @returns Código gerado a partir dos dados, ou a própria linha digitável informada (sem conferir)
   * @throws {Error} Quando algum dado é inválido ou um campo obrigatório está vazio
   */
  code(): string {
    if (typeof this.input === 'string') return this.input;

    // O CRC também cobre o id (63) e o tamanho (04) do próprio campo
    const body = `${Fields.build(this.input)}6304`;

    return body + CRC.calc(body);
  }

  /**
   * Decodifica o Pix nos seus campos.
   *
   * @returns Valor de cada campo, como está escrito no código
   * @throws {Error} Quando o código é inválido; a mensagem indica o motivo
   */
  parse(): PixParsed {
    const code = this.code();

    // Confere o formato e os campos em todos os níveis
    const fields = Fields.read(code) as unknown as Omit<PixParsed, 'crc'>;
    const crc = code.slice(-4);

    // O CRC precisa ser o último campo e bater com o restante do código
    if (code.slice(-8, -4) !== '6304' || CRC.calc(code.slice(0, -4)) !== crc.toUpperCase()) {
      throw new Error('CRC inválido');
    }

    return { ...fields, crc };
  }

  /**
   * Confere o formato dos campos, os campos obrigatórios e o CRC.
   *
   * Não consulta o banco: não garante que a chave exista.
   *
   * @returns true quando o Pix é válido
   */
  validate(): boolean {
    try {
      // Só é possível decodificar um Pix válido
      this.parse();
      return true;
    } catch {
      return false;
    }
  }
}

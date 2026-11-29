/**
 * pix.js: geração e validação do Pix copia e cola (BR Code).
 *
 * @see https://www.bcb.gov.br/content/estabilidadefinanceira/SiteAssets/Manual%20do%20BR%20Code.pdf
 */
import type { KeyType, PixData, PixField } from './pix.interface';
import { CRC } from './utils/crc';

// Reexporta os tipos para quem usa a biblioteca
export type * from './pix.interface';

/**
 * Gera e valida a linha digitável do Pix.
 *
 * @example
 * const pix = new Pix({ key: 'klawdyo@gmail.com', name: 'Claudio', city: 'Assu', txId: 'ABC123' });
 * const code = pix.code();
 * Pix.validate(code); // -> true
 */
export class Pix {
  /** Identificador do Pix no Banco Central */
  private static readonly GUI = 'BR.GOV.BCB.PIX';

  /**
   * Formato de cada tipo de chave. A ordem importa: vale o primeiro que combinar.
   */
  private static readonly KEY_PATTERNS: [KeyType, RegExp][] = [
    ['email', /@/],
    ['phone', /^\+/],
    ['cpf', /^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/],
    ['cnpj', /^\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}$/],
    ['random', /^[0-9a-f]{4,}-[0-9a-f]{4,}-[0-9a-f]{4,}-[0-9a-f]{4,}-[0-9a-f]{4,}$/],
  ];

  /** Letras que a normalização Unicode não separa do "acento" */
  private static readonly SPECIAL_LETTERS: Record<string, string> = {
    Æ: 'A', æ: 'a', Ð: 'D', ð: 'o', Ø: 'O', ø: 'o', Þ: 's', þ: 'b', ß: 'B',
  };

  /**
   * Cria um Pix a partir dos dados da cobrança.
   *
   * @param data Dados da cobrança
   */
  constructor(private readonly data: PixData) {}

  /**
   * Gera a linha digitável (Pix copia e cola).
   *
   * @returns Código pronto para pagamento
   * @throws {Error} Quando algum dado é inválido ou um campo obrigatório está vazio
   */
  code(): string {
    // Monta todos os campos, na ordem do padrão
    const body = this.fields().map((field) => this.build(field)).join('');

    // O CRC também cobre o id (63) e o tamanho (04) do próprio campo
    const start = `${body}6304`;

    return start + CRC.calc(start);
  }

  /**
   * Confere se uma linha digitável é um Pix válido: formato dos campos,
   * campos obrigatórios e CRC.
   *
   * Não consulta o banco: não garante que a chave exista.
   *
   * @param code Linha digitável
   * @returns true quando o código é válido
   */
  static validate(code: string): boolean {
    // Separa os campos principais
    const fields = Pix.parse(code);
    if (!fields) return false;

    // O CRC precisa ser o último campo e ter 4 caracteres
    if (code.slice(-8, -4) !== '6304') return false;

    // O CRC informado precisa bater com o calculado
    if (CRC.calc(code.slice(0, -4)) !== code.slice(-4).toUpperCase()) return false;

    // Lê os campos internos da conta do recebedor
    const account = Pix.parse(fields.get('26') ?? '');
    if (!account) return false;

    // O campo adicional é opcional, mas, se existir, precisa estar bem formado
    const extra = fields.get('62');
    if (extra !== undefined && !Pix.parse(extra)) return false;

    // Confere os campos obrigatórios e os valores fixos
    return (
      fields.get('00') === '01' &&
      account.get('00')?.toUpperCase() === Pix.GUI &&
      // Pix estático tem a chave (01); Pix dinâmico tem a URL (25)
      (account.has('01') || account.has('25')) &&
      fields.has('52') &&
      fields.get('53') === '986' &&
      fields.get('58') === 'BR' &&
      fields.has('59') &&
      fields.has('60')
    );
  }

  /**
   * Identifica o tipo de uma chave Pix.
   *
   * @param key Chave Pix, formatada ou não
   * @returns Tipo da chave, ou undefined quando o formato não é reconhecido
   *
   * @example
   * Pix.type('170.803.140-54'); // -> 'cpf'
   */
  static type(key: string): KeyType | undefined {
    // Procura o primeiro formato que combina com a chave
    return Pix.KEY_PATTERNS.find(([, pattern]) => pattern.test(key))?.[0];
  }

  /**
   * Remove a formatação de CPF, CNPJ e telefone. As demais chaves não mudam.
   *
   * @param key Chave Pix
   * @returns Chave no formato esperado pelo banco
   *
   * @example
   * Pix.clean('+55 (84) 9 9696-4567'); // -> '+5584996964567'
   */
  static clean(key: string): string {
    const type = Pix.type(key);

    // CPF e CNPJ aceitam somente números
    if (type === 'cpf' || type === 'cnpj') return String(key).replace(/\D/g, '');

    // Telefone aceita números e o sinal de "+"
    if (type === 'phone') return key.replace(/[^+\d]/g, '');

    // E-mail, chave aleatória e formatos desconhecidos ficam como estão
    return key;
  }

  /**
   * Separa um texto nos campos "id (2) + tamanho (2) + valor".
   *
   * @param text Texto a decodificar
   * @returns Mapa de id para valor, ou null quando o texto está mal formado
   */
  private static parse(text: string): Map<string, string> | null {
    const fields = new Map<string, string>();
    let rest = text;

    // Consome um campo por vez até o texto acabar
    while (rest) {
      // O cabeçalho tem 4 dígitos: id e tamanho
      const header = /^(\d{2})(\d{2})/.exec(rest);
      if (!header) return null;

      const [, id, size] = header as unknown as [string, string, string];
      const end = 4 + Number(size);
      const value = rest.slice(4, end);

      // O valor precisa estar completo e o id não pode se repetir
      if (value.length !== Number(size) || fields.has(id)) return null;

      fields.set(id, value);
      rest = rest.slice(end);
    }

    // Um texto vazio não contém campos
    return fields.size ? fields : null;
  }

  /**
   * Descreve todos os campos do BR Code (exceto o CRC).
   *
   * @returns Lista de campos na ordem em que aparecem no código
   */
  private fields(): PixField[] {
    const { key, name, city, zipcode, description, isUnique } = this.data;

    return [
      { id: 0, name: 'Payload Format Indicator', value: '01', required: true },
      // "12" indica que o código só pode ser usado uma vez
      { id: 1, name: 'Point of Initiation Method', value: isUnique ? '12' : '' },
      {
        id: 26,
        name: 'Merchant Account Information',
        required: true,
        children: [
          { id: 0, name: 'GUI', value: Pix.GUI, required: true },
          { id: 1, name: 'PIX Key', value: key ? Pix.clean(key) : '', required: true },
          { id: 2, name: 'Transaction Description', value: this.text(description, 25) },
        ],
      },
      { id: 52, name: 'Merchant Category Code', value: '0000', required: true },
      // 986 é o código do real (ISO 4217)
      { id: 53, name: 'Transaction Currency', value: '986', required: true },
      { id: 54, name: 'Transaction Amount', value: this.amount() },
      { id: 58, name: 'Country Code', value: 'BR', required: true },
      { id: 59, name: 'Merchant Name', value: this.text(name, 25), required: true },
      { id: 60, name: 'Merchant City', value: this.text(city, 15), required: true },
      // O CEP leva somente os números
      { id: 61, name: 'Postal Code', value: String(zipcode ?? '').replace(/\D/g, '').slice(0, 15) },
      {
        id: 62,
        name: 'Additional Data Field Template',
        required: true,
        children: [
          { id: 5, name: 'Reference Label', value: this.txId(), required: true },
          {
            id: 50,
            name: 'Payment System Specific Template',
            children: [
              { id: 0, name: 'Globally Unique Identifier', value: 'BR.GOV.BCB.BRCODE' },
              { id: 1, name: 'Payment System Version', value: '1.0.0' },
            ],
          },
        ],
      },
    ];
  }

  /**
   * Converte um campo (e seus filhos) para o formato "id + tamanho + valor".
   *
   * @param field Campo a converter
   * @returns Trecho do código, ou texto vazio para campo opcional sem valor
   * @throws {Error} Quando um campo obrigatório está vazio ou passa de 99 caracteres
   */
  private build({ id, name, value = '', required = false, children }: PixField): string {
    // Campos com filhos têm o conteúdo formado por eles; os demais perdem os acentos
    const content = children ? children.map((child) => this.build(child)).join('') : this.plain(value);

    // Campo vazio: erro se for obrigatório, ou é simplesmente omitido
    if (!content) {
      if (required) throw new Error(`"${name}" is required`);
      return '';
    }

    // O tamanho só tem 2 dígitos; passar disso corromperia o código
    if (content.length > 99) throw new Error(`"${name}" não pode ter mais de 99 caracteres`);

    return `${String(id).padStart(2, '0')}${String(content.length).padStart(2, '0')}${content}`;
  }

  /**
   * Formata o valor da cobrança com 2 casas decimais.
   *
   * @returns Valor formatado, ou texto vazio quando não há valor
   * @throws {Error} Quando o valor não é um número positivo
   */
  private amount(): string {
    const { amount } = this.data;

    // Sem valor ou zero: o campo é omitido
    if (!amount) return '';

    // Number() rejeita textos como "12,69", que antes viravam 12.00
    const number = Number(amount);

    if (!Number.isFinite(number) || number < 0) {
      throw new Error('amount precisa ser um número positivo, com ponto como separador decimal');
    }

    return number.toFixed(2);
  }

  /**
   * Valida o identificador da transação.
   *
   * @returns txId como texto, ou texto vazio quando não informado
   * @throws {Error} Quando é longo demais ou tem caracteres não permitidos
   */
  private txId(): string {
    const { txId } = this.data;

    // A obrigatoriedade é conferida na montagem do campo
    if (!txId) return '';

    const text = String(txId);

    if (text.length > 25) throw new Error('txId não pode ter mais de 25 caracteres');

    if (/[^0-9a-z]/i.test(text)) throw new Error('txId só permite letras e números');

    return text;
  }

  /**
   * Prepara um texto livre: remove acentos, corta no limite e apara os espaços.
   *
   * @param value Texto informado
   * @param max Número máximo de caracteres
   * @returns Texto pronto para o código
   */
  private text(value: string | null | undefined, max: number): string {
    // Remove os acentos antes do corte para o limite contar apenas as letras finais
    return value ? this.plain(String(value)).slice(0, max).trim() : '';
  }

  /**
   * Remove os acentos de um texto.
   *
   * @param value Texto original
   * @returns Texto sem acentos
   */
  private plain(value: string): string {
    return (
      value
        // Separa cada letra do seu acento
        .normalize('NFD')
        // Apaga os acentos
        .replace(/[̀-ͯ]/g, '')
        // Recompõe o que não era acento
        .normalize('NFC')
        // Troca as letras que não podem ser separadas
        .replace(/[ÆæÐðØøÞþß]/g, (letter) => Pix.SPECIAL_LETTERS[letter]!)
    );
  }
}

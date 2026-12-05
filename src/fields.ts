/**
 * Campos do BR Code: quais existem, quem é filho de quem, como são montados e lidos.
 */
import type { PixData, PixField } from './pix.interface';
import { Key } from './utils/key';
import { Utils } from './utils/utils';

/**
 * Definição, montagem e leitura dos campos do BR Code.
 */
export class Fields {
  /** Árvore de campos, na ordem em que aparecem no código (exceto o CRC) */
  static readonly LIST: readonly PixField[] = [
    { id: 0, key: 'format', name: 'Payload Format Indicator', required: true, fixed: '01' },
    // "12" indica que o código só pode ser usado uma vez
    { id: 1, key: 'initiation', name: 'Point of Initiation Method', value: ({ isUnique }) => (isUnique ? '12' : '') },
    {
      id: 26,
      key: 'account',
      name: 'Merchant Account Information',
      required: true,
      // Pix estático tem a chave; Pix dinâmico tem a URL
      oneOf: ['key', 'url'],
      children: [
        { id: 0, key: 'gui', name: 'GUI', required: true, fixed: 'BR.GOV.BCB.PIX', anyCase: true },
        { id: 1, key: 'key', name: 'PIX Key', value: ({ key }) => Fields.pixKey(key) },
        { id: 2, key: 'description', name: 'Transaction Description', value: ({ description }) => Utils.text(description, 25) },
        // A biblioteca não gera Pix dinâmico: a URL é apenas lida
        { id: 25, key: 'url', name: 'Payload URL' },
      ],
    },
    { id: 52, key: 'category', name: 'Merchant Category Code', required: true, value: () => '0000' },
    // 986 é o código do real (ISO 4217)
    { id: 53, key: 'currency', name: 'Transaction Currency', required: true, fixed: '986' },
    { id: 54, key: 'amount', name: 'Transaction Amount', value: ({ amount }) => Utils.amount(amount) },
    { id: 58, key: 'country', name: 'Country Code', required: true, fixed: 'BR' },
    { id: 59, key: 'name', name: 'Merchant Name', required: true, value: ({ name }) => Utils.text(name, 25) },
    { id: 60, key: 'city', name: 'Merchant City', required: true, value: ({ city }) => Utils.text(city, 15) },
    // O CEP leva somente os números
    { id: 61, key: 'zipcode', name: 'Postal Code', value: ({ zipcode }) => String(zipcode ?? '').replace(/\D/g, '').slice(0, 15) },
    {
      id: 62,
      key: 'additional',
      name: 'Additional Data Field Template',
      children: [
        { id: 5, key: 'txId', name: 'Reference Label', value: ({ txId }) => Fields.txId(txId) },
        {
          id: 50,
          key: 'system',
          name: 'Payment System Specific Template',
          children: [
            { id: 0, key: 'gui', name: 'Globally Unique Identifier', value: () => 'BR.GOV.BCB.BRCODE' },
            { id: 1, key: 'version', name: 'Payment System Version', value: () => '1.0.0' },
          ],
        },
      ],
    },
  ];

  /**
   * Monta os campos no formato "id + tamanho + valor".
   *
   * @param data Dados da cobrança
   * @param fields Campos a montar. Por padrão, a árvore completa
   * @returns Trecho do código correspondente aos campos
   * @throws {Error} Quando um campo obrigatório está vazio ou passa de 99 caracteres
   */
  static build(data: PixData, fields: readonly PixField[] = Fields.LIST): string {
    return fields.map((field) => Fields.buildField(data, field)).join('');
  }

  /**
   * Monta um único campo (e os seus filhos).
   *
   * @param data Dados da cobrança
   * @param field Campo a montar
   * @returns Trecho do código, ou texto vazio para campo opcional sem valor
   * @throws {Error} Quando o campo é obrigatório e está vazio, ou passa de 99 caracteres
   */
  private static buildField(data: PixData, { id, name, required, fixed, value, children }: PixField): string {
    // Campos com filhos têm o conteúdo formado por eles; os demais perdem os acentos
    const content = children ? Fields.build(data, children) : Utils.plain(fixed ?? value?.(data) ?? '');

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
   * Lê um trecho do código, conferindo o tamanho de cada campo em todos os níveis.
   *
   * Campos que não estão na árvore são aceitos, desde que bem formados, e ignorados.
   *
   * @param text Trecho a ler
   * @param fields Campos esperados. Por padrão, a árvore completa
   * @returns Objeto com o valor de cada campo, usando a propriedade key como nome
   * @throws {Error} Quando um campo está mal formado, ausente ou com valor inválido
   */
  static read(text: string, fields: readonly PixField[] = Fields.LIST): Record<string, unknown> {
    const values = Fields.split(text);
    const result: Record<string, unknown> = {};

    for (const field of fields) {
      const value = values.get(field.id);

      // Campo ausente ou vazio: erro se for obrigatório, ou é simplesmente omitido
      if (!value) {
        if (field.required) throw new Error(`"${field.name}" is required`);
        continue;
      }

      result[field.key] = Fields.readField(value, field);
    }

    return result;
  }

  /**
   * Lê o conteúdo de um único campo.
   *
   * @param value Conteúdo do campo
   * @param field Definição do campo
   * @returns O próprio texto ou, se o campo tem filhos, um objeto com eles
   * @throws {Error} Quando o conteúdo não atende à definição
   */
  private static readField(value: string, { name, fixed, anyCase, oneOf, children }: PixField): unknown {
    if (children) {
      // Lê os filhos: os tamanhos deles precisam preencher o pai exatamente
      const result = Fields.read(value, children);

      if (oneOf && !oneOf.some((key) => key in result)) {
        throw new Error(`"${name}" precisa ter um destes campos: ${oneOf.join(', ')}`);
      }

      return result;
    }

    // Confere os campos que só aceitam um valor
    if (fixed && (anyCase ? value.toUpperCase() : value) !== fixed) {
      throw new Error(`"${name}" precisa ser "${fixed}"`);
    }

    return value;
  }

  /**
   * Separa um texto nos campos "id (2) + tamanho (2) + valor".
   *
   * @param text Texto a separar
   * @returns Mapa de id para valor
   * @throws {Error} Quando um cabeçalho ou um tamanho não confere, ou o id se repete
   */
  private static split(text: string): Map<number, string> {
    const values = new Map<number, string>();
    let rest = text;

    // Consome um campo por vez até o texto acabar
    while (rest) {
      // O cabeçalho tem 4 dígitos: id e tamanho
      if (!/^\d{4}/.test(rest)) throw new Error(`Campo mal formado em "${rest}"`);

      const id = Number(rest.slice(0, 2));
      const size = Number(rest.slice(2, 4));
      const value = rest.slice(4, 4 + size);

      // O tamanho declarado precisa caber no conteúdo
      if (value.length !== size) {
        throw new Error(`Campo ${rest.slice(0, 2)} declara ${size} caracteres, mas tem ${value.length}`);
      }

      if (values.has(id)) throw new Error(`Campo ${rest.slice(0, 2)} repetido`);

      values.set(id, value);
      rest = rest.slice(4 + size);
    }

    return values;
  }

  /**
   * Prepara a chave Pix para a geração.
   *
   * @param key Chave informada
   * @returns Chave sem formatação
   * @throws {Error} Quando a chave não é informada
   */
  private static pixKey(key: string): string {
    if (!key) throw new Error('"PIX Key" is required');

    return Key.parse(key).value;
  }

  /**
   * Valida o identificador da transação.
   *
   * @param txId Identificador informado
   * @returns txId como texto
   * @throws {Error} Quando não é informado, é longo demais ou tem caracteres não permitidos
   */
  private static txId(txId: PixData['txId']): string {
    if (!txId) throw new Error('"Reference Label" is required');

    const text = String(txId);

    if (text.length > 25) throw new Error('txId não pode ter mais de 25 caracteres');

    if (/[^0-9a-z]/i.test(text)) throw new Error('txId só permite letras e números');

    return text;
  }
}

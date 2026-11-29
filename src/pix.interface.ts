/**
 * Tipos usados na geração do Pix.
 */

/** Tipos de chave aceitos pelo Pix */
export type KeyType = 'cpf' | 'cnpj' | 'email' | 'phone' | 'random';

/** Dados necessários para gerar um Pix */
export interface PixData {
  /** Chave Pix do recebedor: CPF, CNPJ, e-mail, telefone (+55...) ou chave aleatória */
  key: string;
  /** Nome do recebedor. É cortado em 25 caracteres */
  name: string;
  /** Cidade do recebedor. É cortada em 15 caracteres */
  city: string;
  /** Identificador da transação: até 25 letras e números */
  txId: string | number;
  /** Valor da cobrança. Sem valor (ou zero), o pagador informa quanto pagar */
  amount?: number | string | null;
  /** CEP do recebedor. Apenas os números são usados */
  zipcode?: number | string | null;
  /** Descrição da transação. É cortada em 25 caracteres */
  description?: string | null;
  /** Indica um código que só pode ser pago uma vez */
  isUnique?: boolean;
}

/** Um campo do BR Code, no formato "id + tamanho + valor" */
export interface PixField {
  /** Número do campo, de 0 a 99 */
  id: number;
  /** Nome do campo, usado nas mensagens de erro */
  name: string;
  /** Conteúdo do campo. É ignorado quando existem campos filhos */
  value?: string;
  /** Indica que o campo não pode ficar vazio */
  required?: boolean;
  /** Campos internos que, juntos, formam o conteúdo deste campo */
  children?: PixField[];
}

/**
 * Tipos usados na geração e na leitura do Pix.
 */

/** Tipos de chave aceitos pelo Pix */
export type KeyType = 'cpf' | 'cnpj' | 'email' | 'phone' | 'random';

/** Resultado da interpretação de uma chave */
export interface KeyInfo {
  /** Chave sem formatação, no formato esperado pelo banco */
  value: string;
  /** Tipo identificado, ou undefined quando o formato não é reconhecido */
  type: KeyType | undefined;
}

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

/** Campos de um Pix já decodificado. Os comentários indicam o id de cada um */
export interface PixParsed {
  /** 00: versão do formato */
  format: string;
  /** 01: "12" indica um código de uso único */
  initiation?: string;
  /** 26: conta do recebedor */
  account: {
    /** 00: identificador do arranjo de pagamento */
    gui: string;
    /** 01: chave Pix (Pix estático) */
    key?: string;
    /** 02: descrição da transação */
    description?: string;
    /** 25: endereço da cobrança (Pix dinâmico) */
    url?: string;
  };
  /** 52: categoria do recebedor */
  category: string;
  /** 53: moeda (986 é o real) */
  currency: string;
  /** 54: valor da cobrança */
  amount?: string;
  /** 58: país */
  country: string;
  /** 59: nome do recebedor */
  name: string;
  /** 60: cidade do recebedor */
  city: string;
  /** 61: CEP do recebedor */
  zipcode?: string;
  /** 62: dados adicionais */
  additional?: {
    /** 05: identificador da transação */
    txId?: string;
    /** 50: dados do sistema de pagamento */
    system?: {
      /** 00: identificador do sistema */
      gui?: string;
      /** 01: versão do sistema */
      version?: string;
    };
  };
  /** 63: código de verificação */
  crc: string;
}

/** Definição de um campo do BR Code, no formato "id + tamanho + valor" */
export interface PixField {
  /** Número do campo, de 0 a 99 */
  id: number;
  /** Nome da propriedade no resultado de parse() */
  key: string;
  /** Nome do campo, usado nas mensagens de erro */
  name: string;
  /** Indica que um código válido precisa ter este campo */
  required?: boolean;
  /** Valor único aceito: usado para gerar e para validar */
  fixed?: string;
  /** Permite que o valor fixo seja lido em maiúsculas ou minúsculas */
  anyCase?: boolean;
  /** Propriedades dos filhos das quais pelo menos uma precisa existir */
  oneOf?: string[];
  /** Obtém o conteúdo do campo a partir dos dados da cobrança */
  value?: (data: PixData) => string;
  /** Campos internos que, juntos, formam o conteúdo deste campo */
  children?: PixField[];
}

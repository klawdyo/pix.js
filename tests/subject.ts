/**
 * Adaptador entre os testes e a implementação testada.
 *
 * É o ÚNICO arquivo de teste que conhece a API da biblioteca. Na refatoração,
 * apenas ele muda: os casos e os resultados esperados permanecem intactos.
 *
 * Versão atual: aponta para o código ORIGINAL (src/*.js).
 */
import { createRequire } from 'node:module';

// O código original é CommonJS, então é carregado com require
const require = createRequire(import.meta.url);
const legacy = require('../src/pix.js');
const { CRC } = require('../src/crc.js');

/**
 * Gera a linha digitável. Em caso de erro, lança uma exceção.
 *
 * O código original devolve null e escreve a mensagem no console, por isso a
 * mensagem é capturada aqui e transformada em exceção.
 */
export function generate(data: object): string {
  const messages: string[] = [];
  const original = console.log;
  console.log = (message: unknown) => messages.push(String(message));

  try {
    const code: string | null = legacy.pix(data);
    if (code === null) throw new Error(messages.at(-1));
    return code;
  } finally {
    // Restaura o console mesmo quando há erro
    console.log = original;
  }
}

/** Identifica o tipo da chave */
export const keyType = (key: string): string | undefined => legacy.getKeyType(key);

/** Remove os caracteres desnecessários da chave */
export const cleanKey = (key: string): string => legacy.sanitizeKey(key);

/** Calcula o CRC16 de um texto */
export const crc = (text: string): string => CRC(text);

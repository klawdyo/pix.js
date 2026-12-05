/**
 * Adaptador entre os testes e a implementação testada.
 *
 * É o ÚNICO arquivo dos testes de referência que mudou na refatoração: os casos
 * e os resultados esperados são os mesmos que passaram no código original.
 */
import { Key, Pix } from '../src/pix';
import type { PixData } from '../src/pix';
import { CRC } from '../src/utils/crc';

/** Gera a linha digitável. Em caso de erro, lança uma exceção */
export function generate(data: object): string {
  // Os testes enviam também dados inválidos, por isso a conversão de tipo
  return new Pix(data as PixData).code();
}

/** Identifica o tipo da chave */
export const keyType = (key: string): string | undefined => Key.parse(key).type;

/** Remove os caracteres desnecessários da chave */
export const cleanKey = (key: string): string => Key.parse(key).value;

/** Calcula o CRC16 de um texto */
export const crc = (text: string): string => CRC.calc(text);

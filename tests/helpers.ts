/**
 * Ferramentas dos testes, independentes da biblioteca testada.
 */

/** Decodifica um texto no formato "id (2) + tamanho (2) + valor" */
export function parse(text: string): Record<string, string> {
  const fields: Record<string, string> = {};
  let position = 0;

  while (position < text.length) {
    const id = text.slice(position, position + 2);
    const size = text.slice(position + 2, position + 4);
    const value = text.slice(position + 4, position + 4 + Number(size));

    // O cabeçalho precisa ser numérico e o valor precisa estar completo
    if (!/^\d{2}$/.test(id) || !/^\d{2}$/.test(size) || value.length !== Number(size)) {
      throw new Error(`Campo mal formado na posição ${position}: ${text}`);
    }

    fields[id] = value;
    position += 4 + value.length;
  }

  return fields;
}

/** Implementação de referência do CRC16/CCITT-FALSE usando inteiros grandes */
export function checksum(text: string): string {
  let crc = 0xffffn;

  for (const byte of Buffer.from(text, 'utf8')) {
    for (let bit = 7; bit >= 0; bit--) {
      // XOR entre o bit mais alto do registrador e o próximo bit da mensagem
      const feedback = ((crc >> 15n) ^ BigInt((byte >> bit) & 1)) & 1n;
      crc = (crc << 1n) & 0xffffn;
      if (feedback) crc ^= 0x1021n;
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Configuração do build: gera a pasta dist.
 */
import { defineConfig } from 'tsdown';

export default defineConfig({
  // Ponto de entrada da biblioteca
  entry: ['src/pix.ts'],
  // Somente módulos ES
  format: 'esm',
  // Gera também o arquivo de tipos (.d.ts)
  dts: true,
  // Funciona no Node e no navegador
  platform: 'neutral',
  // Versão do JavaScript gerado
  target: 'es2022',
  // Mapas para depuração
  sourcemap: true,
  // Limpa a pasta dist antes de cada build
  clean: true,
});

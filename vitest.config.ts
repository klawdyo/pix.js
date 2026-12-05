/**
 * Configuração dos testes.
 */
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Somente os testes do projeto (ignora a pasta .temp)
    include: ['tests/**/*.test.ts'],
  },
});

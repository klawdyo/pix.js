# pix.js

Biblioteca para **gerar**, **ler** e **validar** o Pix copia e cola (linha digitável).

- Escrita em TypeScript, com os tipos incluídos
- Sem dependências
- Somente módulos ES (Node 20.19 ou superior e navegadores)

## Instalação

```sh
npm install @klawdyo/pix.js
```

## Como usar

### Estático simples

O mínimo necessário é a chave, o nome e a cidade do recebedor e um identificador da transação.

```ts
import { Pix } from '@klawdyo/pix.js';

const pix = new Pix({
  key: 'klawdyo@gmail.com',
  name: 'Jose Claudio Medeiros de Lima',
  city: 'Assu/RN',
  txId: 'ASD123',
});

// Linha digitável (Pix copia e cola)
const code = pix.code();
```

### Com valor, descrição e CEP

```ts
const code = new Pix({
  key: '3066362f-020c-4b46-9c1b-4ee3cf8a1bcc',
  name: 'Jose Claudio Medeiros de Lima',
  city: 'Assú/RN',
  txId: '12345',
  amount: 349.99,
  zipcode: '59650-000',
  description: 'Parcela 1/24 - Sistema + Site',
  isUnique: true,
}).code();
```

### Dados aceitos

| Campo         | Obrigatório | Regra                                                                    |
| ------------- | ----------- | ------------------------------------------------------------------------ |
| `key`         | sim         | CPF, CNPJ, e-mail, telefone (`+55...`) ou chave aleatória                |
| `name`        | sim         | Cortado em 25 caracteres                                                 |
| `city`        | sim         | Cortada em 15 caracteres                                                 |
| `txId`        | sim         | Até 25 letras e números                                                  |
| `amount`      | não         | Número positivo (ponto decimal). Sem valor ou zero, o pagador o informa  |
| `zipcode`     | não         | Somente os números são usados                                            |
| `description` | não         | Cortada em 25 caracteres                                                 |
| `isUnique`    | não         | `true` para um código de pagamento único                                 |

Os acentos são removidos automaticamente.

### Erros

`code()` lança um `Error` quando um dado é inválido:

```ts
try {
  new Pix({ key: 'klawdyo@gmail.com', name: 'Claudio', city: 'Assu', txId: 'ABC-1' }).code();
} catch (error) {
  // txId só permite letras e números
}
```

A chave e a descrição ficam no mesmo campo do código, limitado a 99 caracteres. Com uma chave longa (um e-mail grande, por exemplo), reduza ou remova a descrição.

## Ler e validar

O construtor aceita os dados da cobrança ou uma linha digitável pronta. A classe tem três métodos:

| Método       | Com dados da cobrança      | Com uma linha digitável                    |
| ------------ | -------------------------- | ------------------------------------------ |
| `code()`     | Gera a linha digitável     | Devolve o texto recebido, sem conferir     |
| `parse()`    | Gera e decodifica          | Decodifica                                 |
| `validate()` | `false` se houver erro     | `true` ou `false`                          |

### parse

Devolve cada campo separado, como está escrito no código. Quando o código é inválido, lança um `Error` com o motivo.

```ts
new Pix(code).parse();
// {
//   format: '01',
//   account: { gui: 'BR.GOV.BCB.PIX', key: '+5584996964567', description: 'Manutencao Mensal' },
//   category: '0000',
//   currency: '986',
//   amount: '12.69',
//   country: 'BR',
//   name: 'Jose Claudio Medeiros de',
//   city: 'Assu/RN',
//   zipcode: '59650000',
//   additional: { txId: '1X2Azzzzzzzz3', system: { gui: 'BR.GOV.BCB.BRCODE', version: '1.0.0' } },
//   crc: '11D5'
// }
```

Os campos que não são conhecidos pela biblioteca precisam estar bem formados, mas não aparecem no resultado.

### validate

Confere:

- o tamanho declarado de cada campo, em todos os níveis (o tamanho de um campo com filhos precisa ser exatamente o dos filhos);
- os campos obrigatórios e os valores fixos;
- a chave (Pix estático) ou a URL (Pix dinâmico);
- o CRC.

```ts
new Pix(code).validate(); // -> true
new Pix('texto qualquer').validate(); // -> false
```

A validação não consulta o banco, ou seja, não garante que a chave exista.

## Chaves

`Key.parse(chave)` devolve a chave limpa (`value`) e o tipo (`type`): `cpf`, `cnpj`, `email`, `phone`, `random`, ou `undefined` quando o formato não é reconhecido. A limpeza já é aplicada na geração do código.

```ts
import { Key } from '@klawdyo/pix.js';

Key.parse('170.803.140-54'); // -> { value: '17080314054', type: 'cpf' }
Key.parse('38.262.543/0001-50'); // -> { value: '38262543000150', type: 'cnpj' }
Key.parse('klawdyo@gmail.com'); // -> { value: 'klawdyo@gmail.com', type: 'email' }
Key.parse('+55 (84) 9 9696-4567'); // -> { value: '+5584996964567', type: 'phone' }
Key.parse('abc'); // -> { value: 'abc', type: undefined }
```

A identificação usa somente o formato: os dígitos verificadores do CPF e do CNPJ não são conferidos. O telefone precisa começar com `+`, senão 11 dígitos são tratados como CPF.

## QR Code

A biblioteca não gera imagens: o QR code é apenas a linha digitável, então use a ferramenta que preferir. Para conferir rapidamente no aplicativo do banco, sem instalar nada no projeto:

```sh
# Mostra o QR code no terminal
npx qrcode 'COLE_A_LINHA_DIGITAVEL'

# Ou salva como imagem
npx qrcode -o pix.png 'COLE_A_LINHA_DIGITAVEL'
```

Use aspas simples, porque o código pode ter espaços e símbolos.

## Desenvolvimento

```sh
npm install        # instala as dependências de desenvolvimento
npm test           # roda os testes
npm run typecheck  # confere os tipos
npm run build      # gera a pasta dist com o tsdown
npm run example    # gera o build e roda examples/pix.ts (Node 22.18 ou superior)
```

Os resultados em `tests/fixtures/payloads.ts` foram gerados pela versão 0.9.0 e servem de referência: uma mudança no código não deve alterá-los.

## Changelog

- **1.0.0** (incompatível com as versões anteriores):
  - Reescrita em TypeScript, com build pelo tsdown e somente módulos ES
  - Nova API: `new Pix(data).code()`, `parse()`, `validate()` e `Key.parse()`
  - Erros agora são lançados como exceção, em vez de retornar `null`
  - Geração de QR code removida; a biblioteca não tem mais dependências
  - Corrigido: nome ou cidade ausentes gravavam o texto `null` no código
  - Corrigido: valores inválidos (`'12,69'`, `'abc'`, negativos) eram aceitos
  - Corrigido: campos com mais de 99 caracteres geravam um código corrompido
- **0.9.0** (10/09/2021): adicionada `sanitizeKey()`
- **0.8.0** (10/09/2021): adicionada `getKeyType()`

## Especificidades do txId

- Nubank aceita txId com hífens, letras, números e barras, mas é obrigatório ter um txId
- Banco do Brasil só aceita letras e números no txId, mas é possível deixá-lo em branco
- Inter exige o txId e só aceita letras e números

Para máxima compatibilidade, pix.js exige um txId somente com letras e números.

## Referências

- [Manual do BR Code, do BCB](https://www.bcb.gov.br/content/estabilidadefinanceira/SiteAssets/Manual%20do%20BR%20Code.pdf)
- [Decodificador Pix](https://pix.nascent.com.br/tools/pix-qr-decoder/)

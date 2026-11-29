# pix.js

Biblioteca para **gerar** e **validar** o Pix copia e cola (linha digitável).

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

## Validação

`Pix.validate(code)` confere o formato dos campos, os campos obrigatórios e o CRC de uma linha digitável. Ela não consulta o banco, ou seja, não garante que a chave exista.

```ts
Pix.validate(code); // -> true
Pix.validate('texto qualquer'); // -> false
```

## Chaves

### Pix.type

Retorna o tipo da chave: `cpf`, `cnpj`, `email`, `phone`, `random`, ou `undefined` quando o formato não é reconhecido.

```ts
Pix.type('170.803.140-54'); // -> 'cpf'
Pix.type('38.262.543/0001-50'); // -> 'cnpj'
Pix.type('klawdyo@gmail.com'); // -> 'email'
Pix.type('+55 (84) 9 9696-4567'); // -> 'phone'
Pix.type('3066362f-020c-4b46-9c1b-4ee3cf8a1bcc'); // -> 'random'
```

A identificação usa somente o formato: os dígitos verificadores do CPF e do CNPJ não são conferidos. O telefone precisa começar com `+`, senão 11 dígitos são tratados como CPF.

### Pix.clean

Remove a formatação de CPF, CNPJ e telefone. Já é aplicada automaticamente em `code()`.

```ts
Pix.clean('170.803.140-54'); // -> '17080314054'
Pix.clean('38.262.543/0001-50'); // -> '38262543000150'
Pix.clean('+55 (84) 9 9696-4567'); // -> '+5584996964567'
```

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
  - Nova API: `new Pix(data).code()`, `Pix.validate()`, `Pix.type()` e `Pix.clean()`
  - Erros agora são lançados como exceção, em vez de retornar `null`
  - Geração de QR code removida; a biblioteca não tem mais dependências
  - Corrigido: nome ou cidade ausentes gravavam o texto `null` no código
  - Corrigido: valores inválidos (`'12,69'`, `'abc'`, negativos) eram aceitos
  - Corrigido: campos com mais de 99 caracteres geravam um código corrompido
- **0.9.0** (10/09/2021): adicionada `sanitizeKey()`
- **0.8.0** (10/09/2021): adicionada `getKeyType()`

## To Do

- Função `parse()` para receber o copia e cola e retornar as partes e os seus valores

## Especificidades do txId

- Nubank aceita txId com hífens, letras, números e barras, mas é obrigatório ter um txId
- Banco do Brasil só aceita letras e números no txId, mas é possível deixá-lo em branco
- Inter exige o txId e só aceita letras e números

Para máxima compatibilidade, pix.js exige um txId somente com letras e números.

## Referências

- [Manual do BR Code, do BCB](https://www.bcb.gov.br/content/estabilidadefinanceira/SiteAssets/Manual%20do%20BR%20Code.pdf)
- [Decodificador Pix](https://pix.nascent.com.br/tools/pix-qr-decoder/)

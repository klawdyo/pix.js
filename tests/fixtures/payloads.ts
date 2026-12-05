/**
 * Resultados de referência ("golden") do código ORIGINAL (v0.9.0).
 *
 * Cada `expected` foi produzido pela implementação anterior à refatoração e
 * NÃO deve ser alterado: é o contrato que a nova versão precisa cumprir.
 */

/** Um caso de referência: entrada e código copia e cola esperado */
export interface PayloadCase {
  /** Descrição do cenário */
  title: string;
  /** Dados informados à biblioteca */
  input: Record<string, string | number | boolean | null>;
  /** Linha digitável gerada pelo código original */
  expected: string;
}

/** Casos agrupados por assunto */
export const payloads: Record<string, PayloadCase[]> = {
  // Exemplos do repositório
  "Exemplos do repositório": [
    {
      title: "examples/pix.js com chave cpf",
      input: {"key":"170.803.140-54","name":"Jose Claudio Medeiros de Lima","city":"Assú/RN","amount":12.69,"zipcode":59650000,"txId":"1X2Azzzzzzzz3","isUnique":false,"description":"Manutenção Mensal"},
      expected: "00020126540014BR.GOV.BCB.PIX0111170803140540217Manutencao Mensal520400005303986540512.695802BR5924Jose Claudio Medeiros de6007Assu/RN610859650000625105131X2Azzzzzzzz350300017BR.GOV.BCB.BRCODE01051.0.063048A09",
    },
    {
      title: "examples/pix.js com chave cnpj",
      input: {"key":"38.262.543/0001-50","name":"Jose Claudio Medeiros de Lima","city":"Assú/RN","amount":12.69,"zipcode":59650000,"txId":"1X2Azzzzzzzz3","isUnique":false,"description":"Manutenção Mensal"},
      expected: "00020126570014BR.GOV.BCB.PIX0114382625430001500217Manutencao Mensal520400005303986540512.695802BR5924Jose Claudio Medeiros de6007Assu/RN610859650000625105131X2Azzzzzzzz350300017BR.GOV.BCB.BRCODE01051.0.063047B99",
    },
    {
      title: "examples/pix.js com chave random",
      input: {"key":"3066362f-020c-4b46-9c1b-4ee3cf8a1bcc","name":"Jose Claudio Medeiros de Lima","city":"Assú/RN","amount":12.69,"zipcode":59650000,"txId":"1X2Azzzzzzzz3","isUnique":false,"description":"Manutenção Mensal"},
      expected: "00020126790014BR.GOV.BCB.PIX01363066362f-020c-4b46-9c1b-4ee3cf8a1bcc0217Manutencao Mensal520400005303986540512.695802BR5924Jose Claudio Medeiros de6007Assu/RN610859650000625105131X2Azzzzzzzz350300017BR.GOV.BCB.BRCODE01051.0.0630486B8",
    },
    {
      title: "examples/pix.js com chave email",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio Medeiros de Lima","city":"Assú/RN","amount":12.69,"zipcode":59650000,"txId":"1X2Azzzzzzzz3","isUnique":false,"description":"Manutenção Mensal"},
      expected: "00020126600014BR.GOV.BCB.PIX0117klawdyo@gmail.com0217Manutencao Mensal520400005303986540512.695802BR5924Jose Claudio Medeiros de6007Assu/RN610859650000625105131X2Azzzzzzzz350300017BR.GOV.BCB.BRCODE01051.0.063040AA2",
    },
    {
      title: "examples/pix.js com chave phone",
      input: {"key":"+55 (84) 9 9696-4567","name":"Jose Claudio Medeiros de Lima","city":"Assú/RN","amount":12.69,"zipcode":59650000,"txId":"1X2Azzzzzzzz3","isUnique":false,"description":"Manutenção Mensal"},
      expected: "00020126570014BR.GOV.BCB.PIX0114+55849969645670217Manutencao Mensal520400005303986540512.695802BR5924Jose Claudio Medeiros de6007Assu/RN610859650000625105131X2Azzzzzzzz350300017BR.GOV.BCB.BRCODE01051.0.0630411D5",
    },
    {
      title: "examples/qrcode.js (linha digitável)",
      input: {"key":"3066362f-020c-4b46-9c1b-4ee3cf8a1bcc","amount":349.99,"txId":"12345","name":"Jose Claudio Medeiros de Lima","city":"Assu/RN","zipcode":59650000,"description":"Parcela 1/24 - Sistema + Site","isUnique":true},
      expected: "00020101021226860014BR.GOV.BCB.PIX01363066362f-020c-4b46-9c1b-4ee3cf8a1bcc0224Parcela 1/24 - Sistema +5204000053039865406349.995802BR5924Jose Claudio Medeiros de6007Assu/RN610859650000624305051234550300017BR.GOV.BCB.BRCODE01051.0.063044A4B",
    },
    {
      title: "readme: estático simples",
      input: {"key":"3066362f-020c-4b46-9c1b-4ee3cf8a1bcc","name":"Jose Claudio Medeiros de Lima","city":"Assu/RN","txId":"ASD123"},
      expected: "00020126580014BR.GOV.BCB.PIX01363066362f-020c-4b46-9c1b-4ee3cf8a1bcc5204000053039865802BR5924Jose Claudio Medeiros de6007Assu/RN62440506ASD12350300017BR.GOV.BCB.BRCODE01051.0.06304E245",
    },
    {
      title: "readme: valor fixo",
      input: {"key":"3066362f-020c-4b46-9c1b-4ee3cf8a1bcc","name":"Jose Claudio Medeiros de Lima","city":"Assu/RN","txId":"ASD123","amount":50.99},
      expected: "00020126580014BR.GOV.BCB.PIX01363066362f-020c-4b46-9c1b-4ee3cf8a1bcc520400005303986540550.995802BR5924Jose Claudio Medeiros de6007Assu/RN62440506ASD12350300017BR.GOV.BCB.BRCODE01051.0.06304A151",
    },
    {
      title: "readme: valor e descrição",
      input: {"key":"3066362f-020c-4b46-9c1b-4ee3cf8a1bcc","name":"Jose Claudio Medeiros de Lima","city":"Assu/RN","txId":"12345","amount":349.99,"zipcode":59650000,"description":"Parcela 1/24 - Sistema + Site"},
      expected: "00020126860014BR.GOV.BCB.PIX01363066362f-020c-4b46-9c1b-4ee3cf8a1bcc0224Parcela 1/24 - Sistema +5204000053039865406349.995802BR5924Jose Claudio Medeiros de6007Assu/RN610859650000624305051234550300017BR.GOV.BCB.BRCODE01051.0.06304306E",
    },
  ],
  // Tipos e formatos de chave
  "Tipos e formatos de chave": [
    {
      title: "CPF formatado",
      input: {"key":"123.456.789-09","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126330014BR.GOV.BCB.PIX0111123456789095204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063040E17",
    },
    {
      title: "CPF só com números",
      input: {"key":"12345678909","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126330014BR.GOV.BCB.PIX0111123456789095204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063040E17",
    },
    {
      title: "CPF parcialmente formatado",
      input: {"key":"123456789-09","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126330014BR.GOV.BCB.PIX0111123456789095204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063040E17",
    },
    {
      title: "CNPJ formatado",
      input: {"key":"11.222.333/0001-81","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126360014BR.GOV.BCB.PIX0114112223330001815204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304957B",
    },
    {
      title: "CNPJ só com números",
      input: {"key":"11222333000181","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126360014BR.GOV.BCB.PIX0114112223330001815204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304957B",
    },
    {
      title: "CNPJ parcialmente formatado",
      input: {"key":"112223330001-81","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126360014BR.GOV.BCB.PIX0114112223330001815204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304957B",
    },
    {
      title: "e-mail com subdomínio e +",
      input: {"key":"maria.silva+pix@loja.com.br","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126490014BR.GOV.BCB.PIX0127maria.silva+pix@loja.com.br5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304AFA9",
    },
    {
      title: "e-mail em maiúsculas",
      input: {"key":"FINANCEIRO@EMPRESA.COM","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126440014BR.GOV.BCB.PIX0122FINANCEIRO@EMPRESA.COM5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.0630479B7",
    },
    {
      title: "telefone limpo",
      input: {"key":"+5511987654321","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126360014BR.GOV.BCB.PIX0114+55119876543215204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.0630455C4",
    },
    {
      title: "telefone formatado",
      input: {"key":"+55 (11) 98765-4321","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126360014BR.GOV.BCB.PIX0114+55119876543215204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.0630455C4",
    },
    {
      title: "chave aleatória",
      input: {"key":"123e4567-e89b-12d3-a456-426614174000","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126580014BR.GOV.BCB.PIX0136123e4567-e89b-12d3-a456-4266141740005204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304BE70",
    },
    {
      title: "chave aleatória em maiúsculas (mantida como veio)",
      input: {"key":"123E4567-E89B-12D3-A456-426614174000","name":"Jose Claudio","city":"Assu","txId":"ABC123"},
      expected: "00020126580014BR.GOV.BCB.PIX0136123E4567-E89B-12D3-A456-4266141740005204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304EE9A",
    },
  ],
  // Nomes com acentos e caracteres especiais
  "Nomes com acentos e caracteres especiais": [
    {
      title: "til e cedilha",
      input: {"key":"klawdyo@gmail.com","name":"João da Conceição","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5917Joao da Conceicao6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063048BAB",
    },
    {
      title: "vários acentos agudos",
      input: {"key":"klawdyo@gmail.com","name":"José Cláudio Araújo","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5919Jose Claudio Araujo6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063047754",
    },
    {
      title: "circunflexo e crase",
      input: {"key":"klawdyo@gmail.com","name":"Antônia Ângela Às Vêzes","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5923Antonia Angela As Vezes6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.0630464D4",
    },
    {
      title: "tudo em maiúsculas",
      input: {"key":"klawdyo@gmail.com","name":"MARIA DAS GRAÇAS ÂNGELO","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5923MARIA DAS GRACAS ANGELO6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304F2D7",
    },
    {
      title: "trema, ampersand e ponto",
      input: {"key":"klawdyo@gmail.com","name":"Müller Açaí & Cia. Ltda.","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5924Muller Acai & Cia. Ltda.6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063047C5E",
    },
    {
      title: "ñ e apóstrofo",
      input: {"key":"klawdyo@gmail.com","name":"Íñigo D'Ávila Peña","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5918Inigo D'Avila Pena6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063049C86",
    },
    {
      title: "razão social acima de 25 caracteres",
      input: {"key":"klawdyo@gmail.com","name":"Padaria Pão de Açúcar Comércio de Alimentos ME","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5925Padaria Pao de Acucar Com6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304B9F0",
    },
    {
      title: "25º caractere é espaço (aparado)",
      input: {"key":"klawdyo@gmail.com","name":"Francisco das Chagas Lima Neto","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5925Francisco das Chagas Lima6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063048160",
    },
    {
      title: "espaços nas bordas",
      input: {"key":"klawdyo@gmail.com","name":"  Cícero Romão  ","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Cicero Romao6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063040899",
    },
    {
      title: "exatamente 25 caracteres",
      input: {"key":"klawdyo@gmail.com","name":"Sebastião Gonçalves Sousa","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5925Sebastiao Goncalves Sousa6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.0630442D4",
    },
    {
      title: "um único caractere",
      input: {"key":"klawdyo@gmail.com","name":"É","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5901E6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063046E5E",
    },
    {
      title: "símbolo fora da tabela de acentos (º)",
      input: {"key":"klawdyo@gmail.com","name":"Cartório 1º Ofício","city":"Assu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5918Cartorio 1º Oficio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063045344",
    },
  ],
  // Cidades
  "Cidades": [
    {
      title: "São Paulo",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"São Paulo","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6009Sao Paulo62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063042826",
    },
    {
      title: "Mossoró",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Mossoró","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6007Mossoro62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063040807",
    },
    {
      title: "Brasília",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Brasília","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6008Brasilia62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.0630418CD",
    },
    {
      title: "Assú/RN",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assú/RN","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6007Assu/RN62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304300B",
    },
    {
      title: "Ceará-Mirim",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Ceará-Mirim","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6011Ceara-Mirim62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063041EC1",
    },
    {
      title: "Ji-Paraná",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Ji-Paraná","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6009Ji-Parana62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304A832",
    },
    {
      title: "Foz do Iguaçu",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Foz do Iguaçu","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6013Foz do Iguacu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304BA19",
    },
    {
      title: "São José do Rio Preto",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"São José do Rio Preto","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6015Sao Jose do Rio62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304BA01",
    },
    {
      title: "Santa Cruz do Capibaribe",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Santa Cruz do Capibaribe","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6015Santa Cruz do C62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063043980",
    },
    {
      title: "Rio de Janeiro",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Rio de Janeiro","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6014Rio de Janeiro62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063041308",
    },
    {
      title: "Olho d'Água",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Olho d'Água","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6011Olho d'Agua62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304AEC7",
    },
    {
      title: "ÁGUA BRANCA",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"ÁGUA BRANCA","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6011AGUA BRANCA62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304D55B",
    },
    {
      title: "Paraíso do Tocantins",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Paraíso do Tocantins","txId":"ABC123"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6015Paraiso do Toca62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063045E58",
    },
  ],
  // Descrições
  "Descrições": [
    {
      title: "com acentos",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","description":"Manutenção Mensal"},
      expected: "00020126600014BR.GOV.BCB.PIX0117klawdyo@gmail.com0217Manutencao Mensal5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304AA54",
    },
    {
      title: "crase e cedilha",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","description":"Doação à instituição"},
      expected: "00020126630014BR.GOV.BCB.PIX0117klawdyo@gmail.com0220Doacao a instituicao5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304D281",
    },
    {
      title: "acima de 25 caracteres",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","description":"Mensalidade referente ao mês de março de 2026"},
      expected: "00020126670014BR.GOV.BCB.PIX0117klawdyo@gmail.com0224Mensalidade referente ao5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063042E76",
    },
    {
      title: "25º caractere é espaço (aparado)",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","description":"Serviço de instalação do equipamento"},
      expected: "00020126670014BR.GOV.BCB.PIX0117klawdyo@gmail.com0224Servico de instalacao do5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304C810",
    },
    {
      title: "só espaços (omitida)",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","description":"     "},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063042E98",
    },
    {
      title: "vazia (omitida)",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","description":""},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063042E98",
    },
    {
      title: "com ordinal nº",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","description":"Inscrição nº 42"},
      expected: "00020126580014BR.GOV.BCB.PIX0117klawdyo@gmail.com0215Inscricao nº 425204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304803F",
    },
    {
      title: "símbolos",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","description":"Pedido #123 (50% off) R$"},
      expected: "00020126670014BR.GOV.BCB.PIX0117klawdyo@gmail.com0224Pedido #123 (50% off) R$5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063048A05",
    },
  ],
  // Valores
  "Valores": [
    {
      title: "número 0.01",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":0.01},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com52040000530398654040.015802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304CC82",
    },
    {
      title: "número 0.1",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":0.1},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com52040000530398654040.105802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304C39F",
    },
    {
      title: "número 1",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":1},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com52040000530398654041.005802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304FCD2",
    },
    {
      title: "número 9.9",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":9.9},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com52040000530398654049.905802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304F77B",
    },
    {
      title: "número 12.69",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":12.69},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com520400005303986540512.695802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304AB45",
    },
    {
      title: "número 50.99",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":50.99},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com520400005303986540550.995802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304C2B5",
    },
    {
      title: "número 100",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":100},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865406100.005802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304F508",
    },
    {
      title: "número 999.999",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":999.999},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com52040000530398654071000.005802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304671C",
    },
    {
      title: "número 10.994",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":10.994},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com520400005303986540510.995802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304FC3B",
    },
    {
      title: "número 1.005",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":1.005},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com52040000530398654041.005802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304FCD2",
    },
    {
      title: "número 1234.5",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":1234.5},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com52040000530398654071234.505802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.0630447E2",
    },
    {
      title: "número 1234567.89",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":1234567.89},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com52040000530398654101234567.895802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304EE18",
    },
    {
      title: "número 9999999999.99",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":9999999999.99},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com52040000530398654139999999999.995802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063049E30",
    },
    {
      title: "texto \"50.5\"",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":"50.5"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com520400005303986540550.505802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304E343",
    },
    {
      title: "texto \"100\"",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":"100"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865406100.005802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304F508",
    },
    {
      title: "zero (omitido)",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":0},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063042E98",
    },
    {
      title: "texto vazio (omitido)",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":""},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063042E98",
    },
    {
      title: "null (omitido)",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","amount":null},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063042E98",
    },
  ],
  // CEP, txId e uso único
  "CEP, txId e uso único": [
    {
      title: "CEP numérico",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","zipcode":59650000},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu61085965000062440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304211C",
    },
    {
      title: "CEP com hífen",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","zipcode":"59650-000"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu61085965000062440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304211C",
    },
    {
      title: "CEP com ponto e hífen",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","zipcode":"59.650-000"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu61085965000062440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304211C",
    },
    {
      title: "CEP vazio (omitido)",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","zipcode":""},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063042E98",
    },
    {
      title: "CEP sem dígitos (omitido)",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","zipcode":"abc"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063042E98",
    },
    {
      title: "txId numérico",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":987654},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu6244050698765450300017BR.GOV.BCB.BRCODE01051.0.063047CE2",
    },
    {
      title: "txId de 1 caractere",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"A"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62390501A50300017BR.GOV.BCB.BRCODE01051.0.063042A95",
    },
    {
      title: "txId com 25 caracteres",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABCDEFGHIJ1234567890abcde"},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62630525ABCDEFGHIJ1234567890abcde50300017BR.GOV.BCB.BRCODE01051.0.06304F921",
    },
    {
      title: "uso único",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","isUnique":true},
      expected: "00020101021226390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.06304D384",
    },
    {
      title: "uso não único explícito",
      input: {"key":"klawdyo@gmail.com","name":"Jose Claudio","city":"Assu","txId":"ABC123","isUnique":false},
      expected: "00020126390014BR.GOV.BCB.PIX0117klawdyo@gmail.com5204000053039865802BR5912Jose Claudio6004Assu62440506ABC12350300017BR.GOV.BCB.BRCODE01051.0.063042E98",
    },
  ],
  // Combinações completas
  "Combinações completas": [
    {
      title: "CPF + todos os campos acentuados",
      input: {"key":"987.654.321-00","name":"Luís Antônio Gonçalves","city":"São Luís","txId":"PED0001","amount":150,"zipcode":"65000-000","description":"Consultoria técnica","isUnique":true},
      expected: "00020101021226560014BR.GOV.BCB.PIX0111987654321000219Consultoria tecnica5204000053039865406150.005802BR5922Luis Antonio Goncalves6008Sao Luis61086500000062450507PED000150300017BR.GOV.BCB.BRCODE01051.0.06304D3C4",
    },
    {
      title: "CNPJ + razão social longa",
      input: {"key":"38.262.543/0001-50","name":"Associação Comunitária São Sebastião","city":"São Gonçalo do Amarante","txId":"DOACAO2026","amount":25.5,"description":"Contribuição voluntária"},
      expected: "00020126630014BR.GOV.BCB.PIX0114382625430001500223Contribuicao voluntaria520400005303986540525.505802BR5925Associacao Comunitaria Sa6014Sao Goncalo do62480510DOACAO202650300017BR.GOV.BCB.BRCODE01051.0.063042ADA",
    },
    {
      title: "telefone + sem valor",
      input: {"key":"+55 (84) 99999-0000","name":"Zé do Côco","city":"Caicó","txId":"COCO1","description":"Água de côco"},
      expected: "00020126520014BR.GOV.BCB.PIX0114+55849999900000212Agua de coco5204000053039865802BR5910Ze do Coco6005Caico62430505COCO150300017BR.GOV.BCB.BRCODE01051.0.063044B76",
    },
    {
      title: "e-mail + valor alto",
      input: {"key":"contato@construcoes.com.br","name":"Construções Irmãos Araújo","city":"Goiânia","txId":"OBRA77","amount":"85000.00","zipcode":74000000,"description":"Entrada da obra"},
      expected: "00020126670014BR.GOV.BCB.PIX0126contato@construcoes.com.br0215Entrada da obra520400005303986540885000.005802BR5925Construcoes Irmaos Araujo6007Goiania61087400000062440506OBRA7750300017BR.GOV.BCB.BRCODE01051.0.063040964",
    },
  ],
};

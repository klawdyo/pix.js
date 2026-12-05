import { Pix } from "../src/pix.ts"



// Teste com valor e com descrição e sem data de vencimento
// (chave trocada por um CPF fictício, com o CRC recalculado)
const pix1 = '00020126460014br.gov.bcb.pix0111123456789090209Pagamento520400005303986540533.335802BR5925JOSE_CLAUDIO_MEDEIROS_DE_6003ACU62110507TesteBB630416B8'

// Teste com valor, com a opção de alterar desativada, 
// vencimento: 30/11/2026
// nome da cobrança: Teste 2
const pix2 = '00020101021226900014br.gov.bcb.pix2568qrcodepix.bb.com.br/pix/v2/cobv/d9c0ec7d-5b64-45d5-bd66-e3f038a1a867520400005303986540533.335802BR5925JOSE_CLAUDIO_MEDEIROS_DE_6003ACU62070503***630468AC'

/*
true
00020101021226900014br.gov.bcb.pix2568qrcodepix.bb.com.br/pix/v2/cobv/d9c0ec7d-5b64-45d5-bd66-e3f038a1a867520400005303986540533.335802BR5925JOSE_CLAUDIO_MEDEIROS_DE_6003ACU62070503***630468AC
{
  format: '01',
  initiation: '12',
  account: {
    gui: 'br.gov.bcb.pix',
    url: 'qrcodepix.bb.com.br/pix/v2/cobv/d9c0ec7d-5b64-45d5-bd66-e3f038a1a867'
  },
  category: '0000',
  currency: '986',
  amount: '33.33',
  country: 'BR',
  name: 'JOSE_CLAUDIO_MEDEIROS_DE_',
  city: 'ACU',
  additional: { txId: '***' },
  crc: '68AC'
}
*/


const a = new Pix(pix1);
console.log(a.validate());
console.log(a.code());
console.log(a.parse());

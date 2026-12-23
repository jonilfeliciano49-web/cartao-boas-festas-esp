
/* ==========================================
   CARTÃO DE BOAS FESTAS — ESCOLA DE SAÚDE PÚBLICA
   ========================================== */


/* 1. IDENTIFICAÇÃO DOS ELEMENTOS */

const wrap = document.getElementById('envelopeWrap');
const openButton = document.getElementById('openButton');
const foldedCard = document.getElementById('foldedCard');

const cover = document.getElementById('cardCover');
const message = document.getElementById('cardMessage');
const back = document.getElementById('cardBack');

const share = document.getElementById('shareArea');

const openLetterButton = document.getElementById('openLetterButton');
const closeLetterButton = document.getElementById('closeLetterButton');
const closeEnvelopeButton = document.getElementById('closeEnvelopeButton');

const whatsappLink = document.getElementById('whatsappLink');
const emailLink = document.getElementById('emailLink');


/* 2. CONTROLO DAS PARTES DO CARTÃO */

function show(part) {

  cover.hidden = part !== 'cover';

  message.hidden = part !== 'message';

  back.hidden = part !== 'back';

}


/* 3. ABRIR O ENVELOPE */

openButton.addEventListener('click', () => {

  wrap.classList.add('open');

  foldedCard.setAttribute('aria-hidden', 'false');

  show('cover');

  openButton.hidden = true;

  share.hidden = false;

});


/* 4. ABRIR A CARTA */

openLetterButton.addEventListener('click', () => {

  show('message');

});


/* 5. FECHAR A CARTA E MOSTRAR O VERSO */

closeLetterButton.addEventListener('click', () => {

  show('back');

});


/* 6. FECHAR O ENVELOPE */

closeEnvelopeButton.addEventListener('click', () => {

  wrap.classList.remove('open');

  foldedCard.setAttribute('aria-hidden', 'true');

  openButton.hidden = false;

  share.hidden = true;

  show('cover');

});


/* 7. CONFIGURAÇÃO DO ENDEREÇO DO CARTÃO */

const url = window.location.origin + window.location.pathname;


/* 8. MENSAGEM DE PARTILHA */

const shareText =
  'A Escola de Saúde Pública deseja-lhe Boas Festas e um Próspero Ano Novo!\n\n' +
  'Veja o nosso cartão: ' + url;


/* 9. PARTILHA PELO WHATSAPP */

whatsappLink.href =
  'https://api.whatsapp.com/send?text=' +
  encodeURIComponent(shareText);

whatsappLink.target = '_blank';

whatsappLink.rel = 'noopener noreferrer';


/* 10. PARTILHA POR E-MAIL */

const emailSubject =
  'Boas Festas | Escola de Saúde Pública';

emailLink.href =
  'mailto:?subject=' +
  encodeURIComponent(emailSubject) +
  '&body=' +
  encodeURIComponent(shareText);


/* ==========================================
   FIM DO SCRIPT
   ========================================== */

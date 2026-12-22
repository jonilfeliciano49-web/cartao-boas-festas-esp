const wrap=document.getElementById('envelopeWrap');
const openButton=document.getElementById('openButton');
const foldedCard=document.getElementById('foldedCard');
const cover=document.getElementById('cardCover');
const message=document.getElementById('cardMessage');
const back=document.getElementById('cardBack');
const share=document.getElementById('shareArea');
function show(part){cover.hidden=part!=='cover';message.hidden=part!=='message';back.hidden=part!=='back';}
openButton.addEventListener('click',()=>{wrap.classList.add('open');foldedCard.setAttribute('aria-hidden','false');show('cover');openButton.hidden=true;share.hidden=false;});
document.getElementById('openLetterButton').addEventListener('click',()=>show('message'));
document.getElementById('closeLetterButton').addEventListener('click',()=>show('back'));
document.getElementById('closeEnvelopeButton').addEventListener('click',()=>{wrap.classList.remove('open');foldedCard.setAttribute('aria-hidden','true');openButton.hidden=false;share.hidden=true;show('cover');});
const url=window.location.href;
const shareText=`A Escola de Saúde Pública deseja-lhe Boas Festas e um Próspero Ano Novo! Veja o cartão: ${url}`;
document.getElementById('whatsappLink').href=`https://wa.me/?text=${encodeURIComponent(shareText)}`;
document.getElementById('emailLink').href=`mailto:?subject=${encodeURIComponent('Boas Festas | Escola de Saúde Pública')}&body=${encodeURIComponent(shareText)}`;

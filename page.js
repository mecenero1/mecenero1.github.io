{
const H=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover: hover) and (pointer: fine)').matches;
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
/* ---------- content ---------- */
const SVC=[
 {n:'Сайт-визитка',s:'Одна–три страницы: кто вы, что предлагаете и как с вами связаться',f:'Мастерам, специалистам и небольшим компаниям, которым нужен понятный адрес в интернете.',l:['Структура и тексты вместе с вами','Дизайн под ваш стиль и удобная вёрстка под телефоны','Карта, контакты и кнопки связи','Подключение домена и хостинга']},
 {n:'Лендинг',s:'Одна страница под одну цель: заявка, запись или продажа',f:'Под рекламную кампанию, запуск новой услуги или мероприятие.',l:['Продуманная последовательность блоков','Форма заявки с политикой и согласием на обработку данных','Яндекс Метрика и цели, если нужна аналитика','Быстрая загрузка на мобильном интернете']},
 {n:'Интернет-магазин',s:'Каталог, корзина и оформление заказа',f:'Тем, кто продаёт товары и хочет принимать заказы напрямую, без маркетплейса.',l:['Каталог с фильтрами и поиском','Корзина и оформление заказа','Подключение онлайн-оплаты и доставки','Страницы с условиями оплаты, доставки, возврата и реквизитами']},
 {n:'Редизайн и поддержка',s:'Обновлю старый сайт или возьму его на сопровождение',f:'Если сайт устарел, медленно работает или его некому вести.',l:['Новый дизайн с сохранением адресов страниц для поиска','Исправление ошибок и ускорение','Правки текстов, цен и фотографий','Обновления и резервные копии']}
];
const STEPS=[
 ['Знакомимся','Вы пишете в Telegram или MAX и рассказываете о своём деле. Я задаю вопросы и предлагаю подходящий формат сайта.'],
 ['Договор','Фиксируем объём работ, срок, стоимость и порядок сдачи. Всё, о чём договорились, записано.'],
 ['Дизайн','Показываю макет и согласовываю его с вами до начала разработки.'],
 ['Разработка','Верстаю и программирую. Проверяю, как сайт выглядит на телефонах, планшетах и компьютерах.'],
 ['Запуск','Подключаю домен и хостинг, настраиваю почту и аналитику, если она нужна, и передаю вам доступы.'],
 ['Поддержка','После запуска остаюсь на связи: правки, обновления и новые разделы.']
];
const FAQ=[
 ['Сколько стоит сайт?','Цена зависит от объёма: визитка проще интернет-магазина. Расскажите о задаче — назову стоимость и срок заранее, и они попадут в договор.'],
 ['Сколько времени занимает работа?','Срок зависит от формата и от того, как быстро будут готовы тексты и фотографии. Я называю его до начала работ и прописываю в договоре.'],
 ['У меня нет текстов и фотографий','Ничего страшного: помогу собрать структуру, написать тексты и подобрать изображения, которые можно законно использовать.'],
 ['Смогу ли я сам что-то поменять?','Да. Если нужно, сделаю удобную панель управления и покажу, как менять тексты, цены и фотографии.'],
 ['Кто отвечает за юридическую сторону сайта?','Я отвечаю за техническую часть: дизайн, вёрстку и работу сайта. Тексты, юридические документы и соответствие сайта требованиям закона — зона владельца сайта. Документы лучше подготовить или проверить у юриста, а я размещу их на сайте.'],
 ['Кому будет принадлежать сайт?','Вам. Домен и хостинг оформляются на ваше имя, а после сдачи я передаю все доступы.'],
 ['Вы работаете с другими городами?','Да, работаю удалённо со всей Россией: обсуждаем всё в переписке и по видеосвязи.']
];
const nb=s=>s.replace(/(^| )(в|и|к|с|у|о|а|я|на|не|по|до|от|за|из|во|со|без|для|что|как) /gi,'$1$2\u00a0');
$('#svc').innerHTML=SVC.map((x,i)=>`<div class="acc${i===0?' open':''}"><button class="acc-h" type="button" aria-expanded="${i===0}" aria-controls="sv${i}" id="svh${i}"><span class="acc-n">${nb(x.n)}</span><span class="acc-s">${nb(x.s)}</span><span class="pm" aria-hidden="true"></span></button><div class="acc-b" id="sv${i}" role="region" aria-labelledby="svh${i}"><div><div class="acc-g"><p class="fit"><b>Кому подойдёт</b>${nb(x.f)}</p><ul>${x.l.map(li=>`<li>${nb(li)}</li>`).join('')}</ul></div></div></div></div>`).join('');
$('#tl').innerHTML=STEPS.map((x,i)=>`<li class="st rv"><span class="dot" aria-hidden="true">${i+1}</span><h3>${x[0]}</h3><p>${nb(x[1])}</p></li>`).join('');
$('#faqlist').innerHTML=FAQ.map((x,i)=>`<div class="acc"><button class="acc-h" type="button" aria-expanded="false" aria-controls="fq${i}" id="fqh${i}"><span class="acc-n">${nb(x[0])}</span><span class="pm" aria-hidden="true"></span></button><div class="acc-b" id="fq${i}" role="region" aria-labelledby="fqh${i}"><div><p>${nb(x[1])}</p></div></div></div>`).join('');
$('#yr').textContent=String(new Date().getFullYear());

/* niches */
const NI=[
 {k:'Кофейни и рестораны',s:'Меню, адрес, заказ с собой',url:'ваша-кофейня.рф',name:'Утро',nav:['Меню','Адрес'],h:'Кофе с собой с 7:00',p:'Зерно местной обжарки',b:'Смотреть меню',t:[['Капучино','220 ₽'],['Раф','260 ₽'],['Круассан','180 ₽']],art:'cup',c:{bg:'#efe4d2',ink:'#24170f',mute:'#5a4636',tile:'#e2d1b5',btn:'#24170f',btnInk:'#efe4d2'},f:['Меню с ценами и фотографиями','Адрес, карта и часы работы','Заказ с собой или бронь столика','Ссылки на доставку и соцсети']},
 {k:'Бренды одежды и товаров',s:'Каталог, корзина, оплата',url:'ваш-бренд.рф',name:'Полотно',nav:['Каталог','Корзина'],h:'Лён и хлопок на каждый день',p:'Шьём небольшими партиями',b:'Перейти в каталог',t:[['Рубашка','4 900 ₽'],['Платье','6 200 ₽'],['Брюки','5 400 ₽']],art:'shirt',c:{bg:'#ecebe6',ink:'#161616',mute:'#55534d',tile:'#dcd9cf',btn:'#161616',btnInk:'#ecebe6'},f:['Каталог с размерами и фильтрами','Корзина и онлайн-оплата','Таблица размеров и уход за вещами','Условия доставки, обмена и возврата']},
 {k:'Салоны красоты',s:'Онлайн-запись и прайс',url:'ваш-салон.рф',name:'Лиса',nav:['Услуги','Мастера'],h:'Запись онлайн за минуту',p:'Без звонков и ожидания',b:'Записаться',t:[['Стрижка','1 800 ₽'],['Маникюр','1 500 ₽'],['Укладка','1 200 ₽']],art:'scissors',c:{bg:'#f5e4e1',ink:'#4a1426',mute:'#7a4656',tile:'#ecd0cb',btn:'#4a1426',btnInk:'#f5e4e1'},f:['Онлайн-запись к нужному мастеру','Прайс и описание услуг','Мастера и примеры работ','Адрес, парковка и часы работы']},
 {k:'Ремонт и услуги',s:'Расчёт стоимости и заявки',url:'ваш-ремонт.рф',name:'Ровно',nav:['Услуги','Работы'],h:'Ремонт квартир под ключ',p:'Смета до начала работ',b:'Рассчитать стоимость',t:[['Косметический','от 3 500 ₽/м²'],['Капитальный','от 7 000 ₽/м²'],['Дизайн-проект','от 1 500 ₽/м²']],art:'roller',c:{bg:'#e5eaec',ink:'#14232b',mute:'#4b5d66',tile:'#d2dbdf',btn:'#14232b',btnInk:'#e5eaec'},f:['Калькулятор стоимости работ','Заявка с согласием на обработку данных','Фотографии выполненных объектов','Этапы работ и условия договора']},
 {k:'Компании и эксперты',s:'Доверие и заявки',url:'ваша-компания.рф',name:'Баланс',nav:['Услуги','Контакты'],h:'Бухгалтерия для малого бизнеса',p:'Ведём ИП и ООО удалённо',b:'Оставить заявку',t:[['Для ИП','от 3 000 ₽'],['Для ООО','от 7 000 ₽'],['Консультация','2 000 ₽']],art:'chart',c:{bg:'#e3ebe3',ink:'#13281c',mute:'#4a6152',tile:'#cfdccf',btn:'#13281c',btnInk:'#e3ebe3'},f:['Понятное описание услуг и цен','Реквизиты и документы на виду','Заявка и быстрые кнопки связи','Раздел частых вопросов']}
];
const ART={
 cup:c=>`<ellipse cx="58" cy="88" rx="46" ry="7" fill="${c.tile}"/><path d="M26 42h60v16a30 30 0 0 1-60 0z" fill="${c.ink}"/><path d="M85 48h6a9.5 9.5 0 0 1 0 19h-8" fill="none" stroke="${c.ink}" stroke-width="6"/><ellipse cx="56" cy="42" rx="30" ry="5.5" fill="#8a5a3c"/><g class="steam"><path d="M45 32c-4-6 4-8 0-15M57 32c-4-6 4-8 0-15M69 32c-4-6 4-8 0-15" fill="none" stroke="${c.mute}" stroke-width="3" stroke-linecap="round" opacity=".6"/></g>`,
 shirt:c=>`<ellipse cx="60" cy="93" rx="40" ry="5" fill="${c.tile}"/><path d="M60 16a5 5 0 1 1 5 5c-2.5 0-5 1.6-5 4.5" fill="none" stroke="${c.ink}" stroke-width="2.6" stroke-linecap="round"/><path d="M60 25.5L30 38h60z" fill="none" stroke="${c.ink}" stroke-width="2.6" stroke-linejoin="round"/><path d="M42 37l11-4c1.5 4.5 12.5 4.5 14 0l11 4 12 17-11 6-5-7v33H46V53l-5 7-11-6z" fill="${c.ink}"/><path d="M53 33c2 5 12 5 14 0" fill="none" stroke="${c.tile}" stroke-width="2"/>`,
 scissors:c=>`<ellipse cx="60" cy="93" rx="38" ry="5" fill="${c.tile}"/><g fill="none" stroke="${c.ink}" stroke-width="5" stroke-linecap="round"><circle cx="43" cy="74" r="10"/><circle cx="77" cy="74" r="10"/><path d="M49 66L84 16M71 66L36 16"/></g><circle cx="60" cy="47.5" r="3" fill="${c.tile}"/>`,
 roller:c=>`<ellipse cx="60" cy="93" rx="38" ry="5" fill="${c.tile}"/><rect x="20" y="16" width="66" height="26" rx="9" fill="${c.ink}"/><rect x="25" y="22" width="56" height="5" rx="2.5" fill="${c.tile}" opacity=".55"/><path d="M86 29h10v22H60v12" fill="none" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/><rect x="53" y="62" width="14" height="28" rx="5" fill="${c.ink}"/>`,
 chart:c=>`<ellipse cx="60" cy="93" rx="42" ry="5" fill="${c.tile}"/><g fill="${c.ink}"><rect x="24" y="60" width="17" height="28" rx="3" opacity=".55"/><rect x="51" y="45" width="17" height="43" rx="3" opacity=".8"/><rect x="78" y="28" width="17" height="60" rx="3"/></g><path d="M22 46L46 30l14 8 32-22" fill="none" stroke="${c.ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 15h9v9" fill="none" stroke="${c.ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`
};
const mockHTML=d=>`<div class="m-top nk" style="--d:.05s"><b>${d.name}</b>${d.nav.map(x=>`<span>${x}</span>`).join('')}</div><div class="m-hero"><div><p class="m-h nk" style="--d:.12s">${nb(d.h)}</p><p class="m-p nk" style="--d:.18s">${nb(d.p)}</p><span class="m-btn nk" style="--d:.24s">${d.b}</span></div><svg class="cup nk" style="--d:.3s" viewBox="0 0 120 100" aria-hidden="true">${ART[d.art](d.c)}</svg></div><div class="m-tiles">${d.t.map((x,i)=>`<div class="nk" style="--d:${(.36+i*.06).toFixed(2)}s"><span>${x[0]}</span><b>${x[1].replace(/ /g,' ')}</b></div>`).join('')}</div>`;
const ntabs=$('#ntabs'),nmock=$('#nmock'),nfeat=$('#nfeat'),nurl=$('#nurl'),nframe=$('#nframe');
ntabs.innerHTML=NI.map((d,i)=>`<button class="ntab spot" role="tab" type="button" id="nt${i}" aria-controls="nmock" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><b>${d.k}</b><span>${d.s}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`).join('');
let ni=-1,nTimer=0,nSeen=RM;
const nShow=()=>{if(!nSeen)return;void nmock.offsetWidth;nmock.classList.add('show');nfeat.classList.add('show')};
function showNiche(i,anim){if(i===ni)return;ni=i;const d=NI[i];
 $$('.ntab',ntabs).forEach((b,k)=>{b.setAttribute('aria-selected',String(k===i));b.tabIndex=k===i?0:-1});
 nmock.setAttribute('aria-labelledby','nt'+i);
 const apply=()=>{const c=d.c;nmock.style.cssText=`--mbg:${c.bg};--mink:${c.ink};--mmute:${c.mute};--mtile:${c.tile};--mbtn:${c.btn};--mbtnink:${c.btnInk}`;nmock.innerHTML=mockHTML(d);nurl.textContent=d.url;nfeat.innerHTML=d.f.map((x,k)=>`<li style="--d:${(.2+k*.07).toFixed(2)}s">${nb(x)}</li>`).join('');nShow()};
 clearTimeout(nTimer);
 if(anim&&!RM){nmock.classList.remove('show');nfeat.classList.remove('show');nframe.classList.remove('sweep');void nframe.offsetWidth;nframe.classList.add('sweep');nTimer=setTimeout(apply,260)}else apply();}
const centerTab=b=>{if(ntabs.scrollWidth>ntabs.clientWidth+2)ntabs.scrollTo({left:b.offsetLeft-(ntabs.clientWidth-b.offsetWidth)/2,behavior:RM?'auto':'smooth'})};
showNiche(0,false);
ntabs.addEventListener('click',e=>{const b=e.target.closest('.ntab');if(!b)return;showNiche(+b.id.slice(2),true);centerTab(b)});
ntabs.addEventListener('keydown',e=>{const k=e.key,n=NI.length;let i;if(k==='ArrowRight'||k==='ArrowDown')i=(ni+1)%n;else if(k==='ArrowLeft'||k==='ArrowUp')i=(ni-1+n)%n;else if(k==='Home')i=0;else if(k==='End')i=n-1;else return;e.preventDefault();showNiche(i,true);const b=$('#nt'+i);b.focus();centerTab(b)});
const nicheIO=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){nSeen=true;nShow();nicheIO.disconnect()}},{threshold:.25});
nicheIO.observe(nmock);

/* copy phone */
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const out=$('.cb-u',b)||b;if(!out.dataset.orig)out.dataset.orig=out.innerHTML;let ok=false;try{await navigator.clipboard.writeText(b.dataset.copy);ok=true}catch(e){}out.textContent=ok?'Номер скопирован, вставьте его в поиск MAX':'Номер для MAX: +7 900 134-64-78';clearTimeout(b._t);b._t=setTimeout(()=>{out.innerHTML=out.dataset.orig},3200)}));

/* accordions */
const setAcc=(it,open)=>{it.classList.toggle('open',open);const b=$('.acc-h',it),body=$('.acc-b',it);b.setAttribute('aria-expanded',String(open));if(open)body.removeAttribute('inert');else body.setAttribute('inert','')};
$$('.acc').forEach(it=>{setAcc(it,it.classList.contains('open'));$('.acc-h',it).addEventListener('click',()=>setAcc(it,!it.classList.contains('open')))});
/* mobile menu */
const menu=$('#menu'),burger=$('#burger');
const openMenu=o=>{burger.setAttribute('aria-expanded',String(o));burger.setAttribute('aria-label',o?'Закрыть меню':'Открыть меню');H.classList.toggle('menu-open',o);
 if(o){const r=burger.getBoundingClientRect();menu.style.setProperty('--cx',(r.left+r.width/2)+'px');menu.style.setProperty('--cy',(r.top+r.height/2)+'px');menu.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>menu.classList.add('open')));document.body.style.overflow='hidden';}
 else{menu.classList.remove('open');document.body.style.overflow='';setTimeout(()=>{if(!menu.classList.contains('open'))menu.hidden=true},RM?0:760);}};
burger.addEventListener('click',()=>openMenu(burger.getAttribute('aria-expanded')!=='true'));
$$('a',menu).forEach(a=>a.addEventListener('click',()=>openMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&burger.getAttribute('aria-expanded')==='true'){openMenu(false);burger.focus()}});
}
document.documentElement.classList.add('ui');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const visible = new Set();
const scenes = document.querySelectorAll('.walker, .scribble, .track, .kband');
function updatePlayback() {
  for (const scene of scenes) {
    const play = visible.has(scene) && !document.hidden && !motion.matches;
    scene.classList.toggle('playing', play);
    const video = scene.matches('video') ? scene : scene.querySelector('video');
    if (!video) continue;
    if (play) {
      if (!video.hasAttribute('src')) video.src = video.dataset.src;
      video.play().catch(() => {});
    } else video.pause();
  }
}
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) visible.add(entry.target);
    else visible.delete(entry.target);
  }
  updatePlayback();
});
scenes.forEach(scene => observer.observe(scene));
document.addEventListener('visibilitychange', updatePlayback);
motion.addEventListener('change', updatePlayback);
// Match the ground speed to the backward travel of a planted hoof in the footage.
const track = document.querySelector('.track');
const runner = track.querySelector('.horse-runner');
const horse = runner.querySelector('video');
function sizeGallop() {
  const scale = runner.offsetHeight / 256;
  if (!scale) return;
  const seconds = (track.clientWidth + runner.offsetWidth) / (780 * scale);
  runner.style.setProperty('--crossing', seconds + 's');
  runner.style.setProperty('--head-start', -seconds * 0.32 + 's');
}
sizeGallop();
new ResizeObserver(sizeGallop).observe(track);
horse.addEventListener('playing', () => track.classList.add('running'));
for (const event of ['pause', 'waiting', 'ended', 'error']) {
  horse.addEventListener(event, () => track.classList.remove('running'));
}

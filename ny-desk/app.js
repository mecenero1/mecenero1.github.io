'use strict'
const $=s=>document.querySelector(s)
const SVC=[
 {n:'Сайт-визитка',s:'Одна–три страницы о том, кто вы, что предлагаете и как с вами связаться',f:'Мастерам, специалистам и небольшим компаниям, которым нужен понятный адрес в интернете.',l:['Структура и тексты вместе с вами','Дизайн под ваш стиль и удобная вёрстка под телефоны','Карта, контакты и кнопки связи','Подключение домена и хостинга']},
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
 ['Поддержка','После запуска остаюсь на связи. Вношу правки и добавляю новые разделы.']
];
const FAQ=[
 ['Сколько стоит сайт?','Цена зависит от количества страниц и функций. Расскажите о задаче — назову стоимость и срок заранее, и они попадут в договор.'],
 ['Сколько времени занимает работа?','Срок зависит от формата и от того, как быстро будут готовы тексты и фотографии. Я называю его до начала работ и прописываю в договоре.'],
 ['У меня нет текстов и фотографий','Ничего страшного: помогу собрать структуру, написать тексты и подобрать изображения, которые можно законно использовать.'],
 ['Смогу ли я сам что-то поменять?','Да. Если нужно, сделаю удобную панель управления и покажу, как менять тексты, цены и фотографии.'],
 ['Кто отвечает за юридическую сторону сайта?','Я отвечаю за техническую часть проекта, включая дизайн, вёрстку и работу сайта. Тексты, юридические документы и соответствие сайта требованиям закона — зона владельца сайта. Документы лучше подготовить или проверить у юриста, а я размещу их на сайте.'],
 ['Кому будет принадлежать сайт?','Вам. Домен и хостинг оформляются на ваше имя, а после сдачи я передаю все доступы.'],
 ['Вы работаете с другими городами?','Да, работаю удалённо со всей Россией. Обсуждаем всё в переписке и по видеосвязи.']
];
const nb=s=>s.replace(/(^| )(в|и|к|с|у|о|а|я|на|не|по|до|от|за|из|во|со|без|для|что|как) /gi,'$1$2\u00a0');

const details=(group,label,body,open=false)=>`<details name="${group}" ${open?'open':''}><summary>${label}</summary>${body}</details>`
$('#svc').innerHTML=SVC.map((item,i)=>details('services',item.n,'<p>'+nb(item.f)+'</p><ul>'+item.l.map(t=>'<li>'+nb(t)+'</li>').join('')+'</ul>',!i)).join('')
$('#questions').innerHTML=FAQ.map(([q,a])=>details('answers',nb(q),'<p>'+nb(a)+'</p>')).join('')
$('#timeline').innerHTML=STEPS.map(([title,desc])=>'<li><h3>'+title+'</h3><p>'+nb(desc)+'</p></li>').join('')
NI.forEach((d,i)=>{
 const b=document.createElement('button')
 b.textContent=d.k
 b.onclick=()=>{
  for(const tag of $('#choices').children)tag.setAttribute('aria-pressed',String(tag===b))
  $('#sample').innerHTML=mockHTML(d)
  for(const [key,value] of Object.entries(d.c))$('#sample').style.setProperty('--'+key,value)
  $('#purpose').textContent=d.s
  $('#features').innerHTML=d.f.map(t=>'<li>'+nb(t)+'</li>').join('')
 }
 $('#choices').append(b)
 if(!i)b.click()
})
function menu(open){
 $('.menu').setAttribute('aria-expanded',open)
 $('.menu').setAttribute('aria-label',open?'Закрыть меню':'Открыть меню')
 $('#nav').classList.toggle('open',open)
}
$('.menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('.menu').focus()}})
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let paused=motion.matches,visible=true
const viewer=$('#viewer')
function sync(){
 $('.desk').classList.toggle('paused',paused)
 $('.train').style.animationPlayState=paused||!visible||viewer.open||document.hidden?'paused':'running'
 const label=paused?'Запустить поезд':'Остановить поезд'
 $('.pause').title=label
 $('.pause').setAttribute('aria-label',label)
 $('.pause span').textContent=paused?'Пуск':'Пауза'
}
$('.pause').onclick=()=>{paused=!paused;sync()}
motion.addEventListener('change',()=>{paused=motion.matches;sync()})
document.addEventListener('visibilitychange',sync)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe($('.desk'))
sync()
function show(){
 viewer.showModal()
 document.body.classList.add('locked')
 sync()
}
function gallery(n){
 viewer.classList.add('gallery')
 $('#modalName').textContent=n?'Манхэттен':'Метро Нью-Йорка'
 $('#media').innerHTML=n?'<img src="ny-desk/fifth.jpeg" alt="Нью-Йорк и птицы у Эмпайр-стейт-билдинг">':'<video controls playsinline loop muted autoplay src="ny-desk/metro.mp4"></video>'
 document.querySelectorAll('[data-slide]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n)))
}
$('.photo').onclick=()=>{gallery(0);show()}
document.querySelectorAll('[data-slide]').forEach(el=>el.onclick=()=>gallery(+el.dataset.slide))
document.querySelectorAll('.cover').forEach(el=>el.onclick=()=>{
 viewer.classList.remove('gallery')
 $('#media').replaceChildren(el.querySelector('img').cloneNode())
 $('#modalName').textContent=el.parentNode.querySelector('h3').textContent
 $('#description').textContent=el.dataset.caption
 $('#visit').href=el.dataset.url
 show()
})
$('.close').onclick=()=>viewer.close()
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()})
viewer.onclose=()=>{document.body.classList.remove('locked');$('#media').replaceChildren();sync()}
$('#max').onclick=async()=>{
 try{await navigator.clipboard.writeText('+79001346478');$('#copied').textContent='Номер скопирован. Найдите меня по нему в MAX.'}
 catch{$('#copied').textContent='Найдите меня в MAX по номеру +7 900 134-64-78.'}
}

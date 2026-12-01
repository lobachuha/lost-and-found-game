const evidence = {
 crack: ['Трещина на корпусе', 'Осмотр таймера', 'Под заводной ручкой — трещина в форме полумесяца.'],
 seven: ['Семь минут', 'Осмотр таймера', 'Стрелка остановилась на семи минутах. На корпусе осталась мука.'],
 lev: ['Описание Льва', 'Пекарня', 'Лев описал трещину и сказал, что таймер принадлежит ему.'],
 loan: ['Утренний заём', 'Пекарня', 'Лев одолжил таймер Ане, чтобы она успела передать письмо сестре.'],
 anya: ['Рассказ Ани', 'Остановка', 'Аня уронила таймер в вагоне, когда на нём оставалось семь минут.'],
 driver: ['Находка водителя', 'Остановка', 'Илья нашёл таймер под сиденьем после рейса.']
};
let found = new Set();
let draft = {};
let confirmed = false;
const content = document.querySelector('#content');
function collect(...ids) { ids.forEach(id => found.add(id)); renderClues(); }
function renderClues() {
 document.querySelector('#count').textContent = found.size;
 document.querySelector('#clues').innerHTML = found.size ? [...found].map(id => `<div class="clue"><strong>${evidence[id][0]}</strong><small>${evidence[id][1]} · ${evidence[id][2]}</small></div>`).join('') : '<p>Пока здесь пусто. Осмотрите находку или поговорите со свидетелями.</p>';
}
function show(place) {
 document.querySelectorAll('nav button').forEach(button => button.classList.toggle('active', button.dataset.place === place));
 if (place === 'bureau') content.innerHTML = `<span class="tag">БЮРО НАХОДОК · УТРО</span><h2>Одна потерянная вещь.<br>Целая история.</h2><p>Водитель трамвая Илья оставил на вашем столе кухонный таймер. Найден под сиденьем после утреннего рейса. Кто-то обязательно за ним вернётся.</p><div class="object"><div class="timer"><strong>7</strong><small>МИНУТ</small></div></div><div class="actions"><button class="action" data-action="inspect">Осмотреть таймер</button></div><div id="response" aria-live="polite"></div>`;
 if (place === 'bakery') content.innerHTML = `<span class="tag">ПЕКАРНЯ · УТРО</span><h2>Тёплый хлеб<br>и чужая спешка.</h2><p>Колокольчик над дверью звенит. Пекарь стряхивает муку с ладоней и смотрит на таймер.</p><div class="actions"><button class="action" data-action="lev">Спросить Льва о таймере</button></div><div id="response" aria-live="polite"></div>`;
 if (place === 'stop') content.innerHTML = `<span class="tag">ТРАМВАЙНАЯ ОСТАНОВКА · УТРО</span><h2>Следующий трамвай<br>уже близко.</h2><p>На остановке Аня держит в руках сложенный конверт. Неподалёку водитель Илья ждёт начала следующего рейса.</p><div class="actions"><button class="action" data-action="anya">Поговорить с Аней</button><button class="action secondary" data-action="driver">Поговорить с Ильёй</button></div><div id="response" aria-live="polite"></div>`;
 if (place === 'journal') journal();
}
function journal() {
 const questions = [ ['owner','Кому принадлежит таймер?',['Льву','Ане','Илье']], ['borrower','Кто одолжил таймер?',['Аня','Лев','Илья']], ['where','Где потеряли таймер?',['В вагоне','В пекарне','На остановке']] ];
 content.innerHTML = `<span class="tag">ЖУРНАЛ · ДЕЛО № 07</span><h2>Соберите историю.</h2><p>Выберите вывод и приложите к нему найденные улики. Для каждого вывода нужны два подтверждения.</p>${questions.map(([key,title,options]) => `<div class="question"><label for="${key}">${title}</label><select id="${key}" data-draft="${key}"><option value="">Выберите ответ</option>${options.map(o=>`<option ${draft[key]===o?'selected':''}>${o}</option>`).join('')}</select><label for="${key}1">Улика</label><select id="${key}1" data-draft="${key}1">${clueOptions(draft[key+'1'])}</select><label for="${key}2">Вторая улика</label><select id="${key}2" data-draft="${key}2">${clueOptions(draft[key+'2'])}</select></div>`).join('')}<button class="action" data-action="check">Проверить версию</button><p class="feedback" id="feedback" aria-live="polite"></p>${confirmed ? endingChoice() : ''}`;
}
function clueOptions(selected) { return '<option value="">Выберите улику</option>' + [...found].map(id=>`<option value="${id}" ${selected===id?'selected':''}>${evidence[id][0]}</option>`).join(''); }
function endingChoice() { return `<div class="dialogue"><strong>Версия подтверждена</strong><p>Лев узнаёт свою вещь. Узнав историю Ани, он говорит, что она может оставить таймер себе. Кому вы его передадите?</p><div class="actions"><button class="action" data-action="end-lev">Вернуть Льву</button><button class="action secondary" data-action="end-anya">Передать Ане</button></div></div>`; }
document.addEventListener('change', e => { if(e.target.dataset.draft) draft[e.target.dataset.draft]=e.target.value; });
document.addEventListener('click', e => {
 const button=e.target.closest('button'); if(!button)return;
 if(button.id==='restart'){found=new Set();draft={};confirmed=false;renderClues();show('bureau');return;}
 if(button.dataset.place){show(button.dataset.place);return;}
 const action=button.dataset.action; const response=document.querySelector('#response');
 if(action==='inspect'){collect('crack','seven');response.innerHTML='<div class="dialogue"><strong>Осмотр</strong><p>Под заводной ручкой видна трещина в форме полумесяца. Стрелка застыла на семи минутах, в углублениях корпуса — мука.</p></div>';}
 if(action==='lev'){collect('lev','loan');response.innerHTML='<div class="dialogue"><strong>Лев, пекарь</strong><p>«Это мой. Под ручкой трещина полумесяцем — уронил его ещё прошлой зимой. Утром одолжил Ане. Ей нужно было забрать письмо из дома и успеть передать сестре перед отъездом. Семь минут до трамвая — вот она и попросила таймер».</p></div>';}
 if(action==='anya'){collect('anya');response.innerHTML='<div class="dialogue"><strong>Аня</strong><p>«Я успела передать письмо. А потом уже в трамвае полезла за конвертом и уронила таймер. Он ударился ручкой о ножку сиденья. Я видела семь минут, прежде чем стрелка застыла. Искала его, но пришлось выходить».</p></div>';}
 if(action==='driver'){collect('driver');response.innerHTML='<div class="dialogue"><strong>Илья, водитель</strong><p>«После рейса проверял салон и нашёл его под сиденьем. Принёс в бюро, вдруг хозяин объявится».</p></div>';}
 if(action==='check') { const checks=[['owner','Льву',['crack','lev'],'Кому принадлежит таймер'],['borrower','Аня',['loan','anya'],'Кто одолжил таймер'],['where','В вагоне',['anya','driver'],'Где потеряли таймер']]; const wrong=checks.find(([k,answer,ids])=>draft[k]!==answer || !ids.every(id=>[draft[k+'1'],draft[k+'2']].includes(id))); if(wrong){document.querySelector('#feedback').textContent=`Перепроверьте вывод «${wrong[3]}» и приложенные к нему улики.`;}else{confirmed=true;journal();document.querySelector('#feedback').textContent='Все три вывода подтверждены.';} }
 if(action==='end-lev'||action==='end-anya'){content.innerHTML=`<span class="tag">ДЕЛО ЗАКРЫТО · СМЕНА ПРОДОЛЖАЕТСЯ</span><h2>У каждой вещи<br>есть дорога домой.</h2><div class="object"><div class="timer"><strong>7</strong><small>МИНУТ</small></div></div><p>${action==='end-lev'?'Лев бережно ставит таймер на полку в пекарне. Рядом он вешает записку от Ани: «Спасибо, что помог успеть».':'С согласия Льва вы передаёте таймер Ане. Дома она заводит его на семь минут и начинает писать сестре первое письмо после отъезда.'}</p><p>На столе бюро уже ждёт следующая находка.</p><button class="action" id="restart">Начать заново</button>`;}
});
renderClues(); show('bureau');

'use strict';
const $=s=>document.querySelector(s);
const p=n=>String(n).padStart(2,'0');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tod=()=>{const d=new Date();return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())};
const CUR={UAH:'₴',USD:'$',EUR:'€',PLN:'zł',GBP:'£'},CK=Object.keys(CUR),FOR=CK.filter(c=>c!=='UAH');
const LOC={uk:'uk-UA',en:'en-GB',pl:'pl-PL'};
const CO=['food','home','utils','transport','fun','health','clothes','fee','other'],CI=['salary','side','gift','otherin'];
const OLD={'Їжа':'food','Житло':'home','Комунальні':'utils','Транспорт':'transport','Розваги':'fun','Здоров’я':'health','Одяг':'clothes','Інше':'other','Зарплата':'salary','Підробіток':'side','Подарунок':'gift'};
const COL=['#2f7d68','#3b6fb6','#c4553d','#8a5fb3','#d49a2a','#4a4f57'];
const IC={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',bal:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10.5h18"/><path d="M7 15h3"/>',add:'<path d="M12 5v14M5 12h14"/>',tbl:'<path d="M4 6h16M4 12h16M4 18h16"/>',ana:'<path d="M4 20h16"/><rect x="5" y="11" width="3" height="6" rx="1"/><rect x="10.5" y="6" width="3" height="11" rx="1"/><rect x="16" y="13" width="3" height="4" rx="1"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'};
const T={
uk:{prevP:'Назад',nextP:'Вперед',ana:'Аналітика',fCur:'Фільтр: валюта операцій',fRep:'Валюта звіту',allCur:'Усі валюти',cmpT:'Порівняння з попереднім періодом',cmpH:'Показник',noPrev:'Для періоду «Весь час» порівняння недоступне',newL:'нове',expC:'Витрати за категоріями',incC:'Доходи за категоріями',tTable:'таблиця',tCat:'Категорія',tSum:'Сума',tShare:'Частка',tCnt:'К-сть',tChg:'Зміна',assAcc:'Активи за рахунками',assCur:'Активи за валютами',liabL:'Зобов’язання',monT:'Доходи та витрати за місяцями',capT2:'Зміна загального капіталу',drillT:'Операції: {0}',dclr:'скинути',histBtn:'Повна історія рахунку (таблиця)',pp:'п.п.',opsN:'Кількість операцій',dMon:'Місяць',dWeek:'Тиждень',dYear:'Рік',dAll:'Весь час',dCust:'Період',dFrom:'Від',dTo:'До',allAcc:'Усі рахунки',capTot:'Загальний капітал',dchg:'Зміна за період',cap5:'Баланс у п’яти валютах на кінець періоду (за курсами зараз)',incs:'Доходи',kNet:'Чисте сальдо',kSpent:'Витрати, % доходів',kSave:'Заощадження, % доходів',kDaily:'Денний бюджет',dailyN:'банк і готівка ÷ днів до кінця періоду',chartT:'Динаміка капіталу',pieT:'Витрати за категоріями',accsT:'Рахунки',recT:'Останні операції',catF:'Категорія: {0}',noData:'Немає даних за цей період',noExp:'Витрат за цей період немає',ty_bank:'Банківський рахунок',ty_cash:'Готівка',ty_savings:'Заощадження',ty_deposit:'Депозит',ty_invest:'Інвестиції',ty_credit:'Кредитний рахунок',ty_other:'Інше',assets:'Активи',liab:'Зобов’язання',capNet:'Чистий капітал (усі рахунки)',shareA:'частка активів',liabB:'зобов’язання',hist:'Історія',archive:'В архів',unarch:'Відновити з архіву',archived:'Архів',arInfo:'Архівні рахунки не приймають нових записів, але їхні кошти входять у капітал.',arNote:'Рахунок в архіві: нові записи недоступні. Відновіть його через «Змінити».',lastAct:'Не можна архівувати останній активний рахунок',type:'Тип рахунку',icon:'Іконка',credHint:'Борг вказуйте від’ємним числом, наприклад −5000',archivedT:'Рахунок в архіві',unarchedT:'Рахунок відновлено',trfL:'Перекази (власні рахунки)',c_fee:'Комісії',c_transfer:'Переказ',trf:'Переказ',from:'Звідки',to:'Куди',sentA:'Сума списання',recvA:'Сума отримання',rateTr:'Курс переказу (необов’язково)',rateTrS:'Курс переказу',rateTrH:'порожнє: поточний курс. Введіть курс або суму отримання.',fee:'Комісія (необов’язково)',feeS:'Комісія',badTr:'Оберіть два різні сальдо',needTwo:'Для переказу потрібно щонайменше два сальдо',trDo:'Переказати',trDone:'Переказ збережено',rateMan:'Курс операції (необов’язково)',rateManH:'Порожнє поле: поточний курс. Введіть фактичний курс, якщо він інший. Загальні курси не змінюються.',rateManE:'Змінюйте, лише якщо для запису потрібен інший курс.',badRate:'Некоректний курс',erSrc:'Джерело курсу: open.er-api.com',nbuSrc:'Джерело курсу: НБУ',manSrc:'Курс введено вручну',cap:'Загальний капітал (усі сальдо)',capN:'На кінець місяця, за курсами зараз',apN:'Операцій із приблизним курсом: {0} (старі записи без історичного курсу)',pdate:'дані від {0}',acc:'Рахунок',dcur:'Валюта режиму «Разом»',dcn:'Авто: валюта вибраного сальдо. Інша валюта перераховується за курсом зараз.',closeBal:'Баланс на кінець місяця',open:'З минулого',net:'Сальдо місяця',pctLine:'Витрати {0} доходів · Заощадження {1}',histBal:'За курсами операцій: {0}',init:'Початковий баланс',initNote:'Валюту не можна змінити, поки є записи',rateThen:'Курс на момент запису',rateNow:'Курс зараз',eqThen:'Еквівалент тоді',eqNow:'Еквівалент зараз',diff:'Різниця',approx:'Приблизно: точний курс на момент запису невідомий (старий запис)',liveSrc:'Джерело: онлайн-курс',snapSrc:'Джерело: вбудований курс НБУ',rateHint:'Курс зараз: 1 {0} = {1}',badAmt:'Введіть коректну суму та дату',saveErr:'Не вдалося зберегти дані на цьому пристрої',dropped:'Пропущено некоректних записів: {0}',editing:'Редагування запису',stale:'курси застарілі (понад 24 год)',rstSure:'Точно замінити всі дані?',deleted:'Видалено',saved:'Збережено',nb:'Рахунки',home:'Головна',add:'Додати',tbl:'Таблиця',set:'Налаштування',left:'Залишилось',in:'Дохід',ex:'Витрата',exs:'Витрати',spent:'Витрачено {0}% доходу',perday:'Можна витрачати близько {0} на день (днів залишилось: {1})',where:'Куди йдуть гроші',noexp:'Витрат за цей місяць ще немає',recent:'Останні записи',norec:'Записів ще немає',del:'Видалити',sure:'Точно?',byc:'Залишок за валютами',vAll:'Разом {0}',vSep:'За валютами',rates:'Курси валют',upd:'Оновити',sLive:'Оновлено: {0}',sSnap:'Вбудовані курси НБУ від 08.12.2026',sOff:'Немає інтернету. Використовуються останні збережені курси',sErr:'Не вдалося оновити. Використовуються останні збережені курси',sBusy:'Оновлюю…',okr:'Курси оновлено',amt:'Сума',cur:'Валюта',cat:'Категорія',date:'Дата',note:'Нотатка (необов’язково)',ph:'Наприклад, «АТБ»',added:'Додано',colB:'Сальдо',tot:'Разом',nom:'Записів за цей місяць ще немає',bt:'Ваші рахунки',bs:'Торкніться рахунку, щоб працювати з ним: записи додаватимуться саме в нього',bnew:'Новий рахунок',name:'Назва',bph:'Наприклад, картка Mono',bcur:'Основна валюта',color:'Колір',mk:'Створити',edit:'Змінити',save:'Зберегти',cancel:'Скасувати',act:'Активне',sure2:'Точно? Усі записи цього сальдо зникнуть. Другі частини переказів в інших сальдо стануть звичайними записами',picked:'Активний рахунок: {0}',theme:'Тема',tA:'Авто',tL:'Світла',tD:'Темна',lang:'Мова',data:'Дані й резервна копія',dnote:'Записи зберігаються лише на цьому пристрої. Зробіть копію, щоб не втратити їх.',bkp:'Скопіювати копію',rst:'Відновити з копії',rstPh:'Вставте сюди текст копії',copied:'Копію скопійовано',bad:'Не вдалося прочитати копію',rdone:'Відновлено',def:'Основне',UAH:'Гривня',USD:'Долар',EUR:'Євро',PLN:'Злотий',GBP:'Фунт',c_food:'Їжа',c_home:'Житло',c_utils:'Комунальні',c_transport:'Транспорт',c_fun:'Розваги',c_health:'Здоров’я',c_clothes:'Одяг',c_other:'Інше',c_salary:'Зарплата',c_side:'Підробіток',c_gift:'Подарунок',c_otherin:'Інше'},
en:{prevP:'Previous',nextP:'Next',ana:'Analytics',fCur:'Filter: transaction currency',fRep:'Report currency',allCur:'All currencies',cmpT:'Comparison with the previous period',cmpH:'Metric',noPrev:'Comparison is unavailable for “All time”',newL:'new',expC:'Expenses by category',incC:'Income by category',tTable:'table',tCat:'Category',tSum:'Amount',tShare:'Share',tCnt:'Count',tChg:'Change',assAcc:'Assets by account',assCur:'Assets by currency',liabL:'Liabilities',monT:'Income and expenses by month',capT2:'Total capital over time',drillT:'Transactions: {0}',dclr:'clear',histBtn:'Full account history (table)',pp:'pp',opsN:'Number of transactions',dMon:'Month',dWeek:'Week',dYear:'Year',dAll:'All time',dCust:'Custom',dFrom:'From',dTo:'To',allAcc:'All accounts',capTot:'Total capital',dchg:'Change over period',cap5:'Balance in five currencies at period end (at current rates)',incs:'Income',kNet:'Net balance',kSpent:'Spent, % of income',kSave:'Saved, % of income',kDaily:'Daily budget',dailyN:'bank and cash ÷ days left in period',chartT:'Capital over time',pieT:'Expenses by category',accsT:'Accounts',recT:'Recent transactions',catF:'Category: {0}',noData:'No data for this period',noExp:'No expenses in this period',ty_bank:'Bank account',ty_cash:'Cash',ty_savings:'Savings',ty_deposit:'Deposit',ty_invest:'Investments',ty_credit:'Credit account',ty_other:'Other',assets:'Assets',liab:'Liabilities',capNet:'Net capital (all accounts)',shareA:'share of assets',liabB:'liability',hist:'History',archive:'Archive',unarch:'Restore from archive',archived:'Archive',arInfo:'Archived accounts take no new entries, but their funds stay in the capital.',arNote:'Account is archived: new entries are unavailable. Restore it via “Edit”.',lastAct:'You can’t archive the last active account',type:'Account type',icon:'Icon',credHint:'Enter the debt as a negative number, e.g. −5000',archivedT:'Account archived',unarchedT:'Account restored',trfL:'Transfers (own accounts)',c_fee:'Fees',c_transfer:'Transfer',trf:'Transfer',from:'From',to:'To',sentA:'Amount sent',recvA:'Amount received',rateTr:'Transfer rate (optional)',rateTrS:'Transfer rate',rateTrH:'empty: current rate. Enter a rate or the received amount.',fee:'Fee (optional)',feeS:'Fee',badTr:'Choose two different balances',needTwo:'You need at least two balances to transfer',trDo:'Transfer',trDone:'Transfer saved',rateMan:'Rate for this entry (optional)',rateManH:'Empty: current rate. Enter the actual rate if it differs. Global rates are not changed.',rateManE:'Change only if this entry needs another rate.',badRate:'Invalid rate',erSrc:'Rate source: open.er-api.com',nbuSrc:'Rate source: NBU',manSrc:'Rate entered manually',cap:'Total capital (all balances)',capN:'At month end, at current rates',apN:'Entries with an approximate rate: {0} (old entries without a historical rate)',pdate:'data from {0}',acc:'Account',dcur:'“Total” view currency',dcn:'Auto: currency of the selected balance. Another currency is converted at the current rate.',closeBal:'Balance at month end',open:'Carried over',net:'Month net',pctLine:'Spent {0} of income · Saved {1}',histBal:'At transaction-time rates: {0}',init:'Initial balance',initNote:'Currency can’t be changed while entries exist',rateThen:'Rate when recorded',rateNow:'Rate now',eqThen:'Equivalent then',eqNow:'Equivalent now',diff:'Difference',approx:'Approximate: the exact rate at the time is unknown (old entry)',liveSrc:'Source: online rate',snapSrc:'Source: built-in NBU rate',rateHint:'Rate now: 1 {0} = {1}',badAmt:'Enter a valid amount and date',saveErr:'Could not save data on this device',dropped:'Invalid entries skipped: {0}',editing:'Editing entry',stale:'rates are outdated (over 24 h)',rstSure:'Really replace all data?',deleted:'Deleted',saved:'Saved',nb:'Accounts',home:'Home',add:'Add',tbl:'Table',set:'Settings',left:'Left',in:'Income',ex:'Expense',exs:'Expenses',spent:'Spent {0}% of income',perday:'You can spend about {0} per day ({1} days left)',where:'Where the money goes',noexp:'No expenses this month yet',recent:'Recent entries',norec:'No entries yet',del:'Delete',sure:'Sure?',byc:'Balance by currency',vAll:'Total {0}',vSep:'By currency',rates:'Exchange rates',upd:'Update',sLive:'Updated: {0}',sSnap:'Built-in NBU rates from 08.12.2026',sOff:'No internet. Last saved rates are used',sErr:'Could not update. Last saved rates are used',sBusy:'Updating…',okr:'Rates updated',amt:'Amount',cur:'Currency',cat:'Category',date:'Date',note:'Note (optional)',ph:'E.g. “Tesco”',added:'Added',colB:'Balance',tot:'Total',nom:'No entries this month yet',bt:'Your accounts',bs:'Tap an account to work with it: new entries go into it',bnew:'New account',name:'Name',bph:'E.g. Mono card',bcur:'Main currency',color:'Color',mk:'Create',edit:'Edit',save:'Save',cancel:'Cancel',act:'Active',sure2:'Sure? All entries of this balance will be lost. Matching parts of transfers in other balances become regular entries',picked:'Active account: {0}',theme:'Theme',tA:'Auto',tL:'Light',tD:'Dark',lang:'Language',data:'Data and backup',dnote:'Entries are stored only on this device. Make a copy so you don’t lose them.',bkp:'Copy backup',rst:'Restore from backup',rstPh:'Paste the backup text here',copied:'Backup copied',bad:'Could not read the backup',rdone:'Restored',def:'Main',UAH:'Hryvnia',USD:'Dollar',EUR:'Euro',PLN:'Zloty',GBP:'Pound',c_food:'Food',c_home:'Housing',c_utils:'Utilities',c_transport:'Transport',c_fun:'Fun',c_health:'Health',c_clothes:'Clothes',c_other:'Other',c_salary:'Salary',c_side:'Side income',c_gift:'Gift',c_otherin:'Other'},
pl:{prevP:'Wstecz',nextP:'Dalej',ana:'Analityka',fCur:'Filtr: waluta operacji',fRep:'Waluta raportu',allCur:'Wszystkie waluty',cmpT:'Porównanie z poprzednim okresem',cmpH:'Wskaźnik',noPrev:'Porównanie niedostępne dla „Cały czas”',newL:'nowe',expC:'Wydatki wg kategorii',incC:'Przychody wg kategorii',tTable:'tabela',tCat:'Kategoria',tSum:'Kwota',tShare:'Udział',tCnt:'Liczba',tChg:'Zmiana',assAcc:'Aktywa wg kont',assCur:'Aktywa wg walut',liabL:'Zobowiązania',monT:'Przychody i wydatki wg miesięcy',capT2:'Zmiana kapitału całkowitego',drillT:'Operacje: {0}',dclr:'wyczyść',histBtn:'Pełna historia konta (tabela)',pp:'p.p.',opsN:'Liczba operacji',dMon:'Miesiąc',dWeek:'Tydzień',dYear:'Rok',dAll:'Cały czas',dCust:'Okres',dFrom:'Od',dTo:'Do',allAcc:'Wszystkie konta',capTot:'Całkowity kapitał',dchg:'Zmiana w okresie',cap5:'Saldo w pięciu walutach na koniec okresu (po aktualnych kursach)',incs:'Przychody',kNet:'Saldo netto',kSpent:'Wydatki, % przychodów',kSave:'Oszczędności, % przychodów',kDaily:'Budżet dzienny',dailyN:'bank i gotówka ÷ dni do końca okresu',chartT:'Zmiana kapitału',pieT:'Wydatki wg kategorii',accsT:'Konta',recT:'Ostatnie operacje',catF:'Kategoria: {0}',noData:'Brak danych za ten okres',noExp:'Brak wydatków w tym okresie',ty_bank:'Konto bankowe',ty_cash:'Gotówka',ty_savings:'Oszczędności',ty_deposit:'Lokata',ty_invest:'Inwestycje',ty_credit:'Konto kredytowe',ty_other:'Inne',assets:'Aktywa',liab:'Zobowiązania',capNet:'Kapitał netto (wszystkie konta)',shareA:'udział w aktywach',liabB:'zobowiązanie',hist:'Historia',archive:'Archiwizuj',unarch:'Przywróć z archiwum',archived:'Archiwum',arInfo:'Konta w archiwum nie przyjmują nowych wpisów, ale ich środki wchodzą do kapitału.',arNote:'Konto jest w archiwum: nowe wpisy niedostępne. Przywróć je przez „Zmień”.',lastAct:'Nie można archiwizować ostatniego aktywnego konta',type:'Typ konta',icon:'Ikona',credHint:'Dług wpisz jako liczbę ujemną, np. −5000',archivedT:'Konto zarchiwizowane',unarchedT:'Konto przywrócone',trfL:'Przelewy (własne konta)',c_fee:'Prowizje',c_transfer:'Przelew',trf:'Przelew',from:'Z konta',to:'Na konto',sentA:'Kwota wysłana',recvA:'Kwota otrzymana',rateTr:'Kurs przelewu (opcjonalnie)',rateTrS:'Kurs przelewu',rateTrH:'puste: aktualny kurs. Wpisz kurs lub kwotę otrzymaną.',fee:'Prowizja (opcjonalnie)',feeS:'Prowizja',badTr:'Wybierz dwa różne salda',needTwo:'Do przelewu potrzebne są co najmniej dwa salda',trDo:'Przelej',trDone:'Zapisano przelew',rateMan:'Kurs operacji (opcjonalnie)',rateManH:'Puste: aktualny kurs. Wpisz faktyczny kurs, jeśli jest inny. Kursy ogólne się nie zmieniają.',rateManE:'Zmieniaj tylko, jeśli wpis wymaga innego kursu.',badRate:'Niepoprawny kurs',erSrc:'Źródło kursu: open.er-api.com',nbuSrc:'Źródło kursu: NBU',manSrc:'Kurs wpisany ręcznie',cap:'Całkowity kapitał (wszystkie salda)',capN:'Na koniec miesiąca, po aktualnych kursach',apN:'Wpisy z przybliżonym kursem: {0} (stare wpisy bez kursu historycznego)',pdate:'dane z {0}',acc:'Konto',dcur:'Waluta widoku „Razem”',dcn:'Auto: waluta wybranego salda. Inna waluta jest przeliczana po aktualnym kursie.',closeBal:'Saldo na koniec miesiąca',open:'Z poprzednich',net:'Wynik miesiąca',pctLine:'Wydatki {0} przychodów · Oszczędności {1}',histBal:'Wg kursów z dnia operacji: {0}',init:'Saldo początkowe',initNote:'Waluty nie można zmienić, dopóki są wpisy',rateThen:'Kurs w chwili zapisu',rateNow:'Kurs teraz',eqThen:'Równowartość wtedy',eqNow:'Równowartość teraz',diff:'Różnica',approx:'Przybliżone: dokładny kurs z tamtej chwili jest nieznany (stary wpis)',liveSrc:'Źródło: kurs online',snapSrc:'Źródło: wbudowany kurs NBU',rateHint:'Kurs teraz: 1 {0} = {1}',badAmt:'Wpisz poprawną kwotę i datę',saveErr:'Nie udało się zapisać danych na tym urządzeniu',dropped:'Pominięto niepoprawnych wpisów: {0}',editing:'Edycja wpisu',stale:'kursy są nieaktualne (ponad 24 h)',rstSure:'Na pewno zastąpić wszystkie dane?',deleted:'Usunięto',saved:'Zapisano',nb:'Konta',home:'Główna',add:'Dodaj',tbl:'Tabela',set:'Ustawienia',left:'Pozostało',in:'Przychód',ex:'Wydatek',exs:'Wydatki',spent:'Wydano {0}% przychodu',perday:'Możesz wydawać około {0} dziennie (dni do końca: {1})',where:'Na co idą pieniądze',noexp:'Brak wydatków w tym miesiącu',recent:'Ostatnie wpisy',norec:'Brak wpisów',del:'Usuń',sure:'Na pewno?',byc:'Saldo według walut',vAll:'Razem {0}',vSep:'Wg walut',rates:'Kursy walut',upd:'Odśwież',sLive:'Zaktualizowano: {0}',sSnap:'Wbudowane kursy NBU z 08.12.2026',sOff:'Brak internetu. Używane są ostatnio zapisane kursy',sErr:'Nie udało się zaktualizować. Używane są ostatnio zapisane kursy',sBusy:'Aktualizuję…',okr:'Kursy zaktualizowane',amt:'Kwota',cur:'Waluta',cat:'Kategoria',date:'Data',note:'Notatka (opcjonalnie)',ph:'Np. „Biedronka”',added:'Dodano',colB:'Saldo',tot:'Razem',nom:'Brak wpisów w tym miesiącu',bt:'Twoje konta',bs:'Dotknij konta, aby z nim pracować: nowe wpisy trafią do niego',bnew:'Nowe konto',name:'Nazwa',bph:'Np. karta Mono',bcur:'Waluta główna',color:'Kolor',mk:'Utwórz',edit:'Zmień',save:'Zapisz',cancel:'Anuluj',act:'Aktywne',sure2:'Na pewno? Wszystkie wpisy tego salda znikną. Drugie części przelewów na innych saldach staną się zwykłymi wpisami',picked:'Aktywne konto: {0}',theme:'Motyw',tA:'Auto',tL:'Jasny',tD:'Ciemny',lang:'Język',data:'Dane i kopia zapasowa',dnote:'Wpisy są zapisane tylko na tym urządzeniu. Zrób kopię, aby ich nie stracić.',bkp:'Skopiuj kopię',rst:'Przywróć z kopii',rstPh:'Wklej tutaj tekst kopii',copied:'Skopiowano kopię',bad:'Nie udało się odczytać kopii',rdone:'Przywrócono',def:'Główne',UAH:'Hrywna',USD:'Dolar',EUR:'Euro',PLN:'Złoty',GBP:'Funt',c_food:'Jedzenie',c_home:'Mieszkanie',c_utils:'Opłaty',c_transport:'Transport',c_fun:'Rozrywka',c_health:'Zdrowie',c_clothes:'Ubrania',c_other:'Inne',c_salary:'Pensja',c_side:'Dodatkowe',c_gift:'Prezent',c_otherin:'Inne'}};
/* ---- стан і збереження ---- */
const K='budget-v1',KS='rb-set',VER=2,DEF={USD:45.035,EUR:48.9118,PLN:11.0231,GBP:58.36};
let ST={theme:'auto',lang:'uk',dc:'auto'};
let D={v:VER,tx:[],bals:[],act:0,view:'all',cur:'UAH',rates:Object.assign({},DEF),rt:{src:'snap',ts:'2026-12-08'}};
let tab='home',ym=tod().slice(0,7),ft='out',ask=null,askb=null,askR=false,M=null,editId=null,editG=null,rerr=0,busy=false,tt,saveFail=false,lastSig='',lastAt=0,dropped=0;
const blank=()=>({amt:'',note:'',date:tod(),cat:'',cur:'',bid:0,rate:'',from:0,to:0,recv:'',fee:''});
let draft=blank();
const t=(k,...a)=>((T[ST.lang]||T.uk)[k]??T.uk[k]??k).replace(/\{(\d)\}/g,(m,i)=>a[i]);
function toast(m){const e=$('#toast');if(!e)return;e.textContent=m;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2600)}
const lcur=()=>({uk:'UAH',en:'USD',pl:'PLN'}[ST.lang]||'UAH');
const DEFN=['Основне','Main','Główne'];
const TYPES=['bank','cash','savings','deposit','invest','credit','other'];
const ICONS=['🏦','💵','🐖','💰','📈','💳','👛','🏠','🚗','🎯'];
const TIC={bank:'🏦',cash:'💵',savings:'🐖',deposit:'💰',invest:'📈',credit:'💳',other:'👛'};
const mn=a=>Math.round(a*1e10)/1e10;
const RSRC=['live','er','nbu','snap','man'];
const conv=(a,r)=>{const sg=a<0?-1:1;return sg*Number((BigInt(Math.abs(a))*BigInt(Math.round(r*1e10))+5000000000n)/10000000000n)};
const parseRate=v=>{const q=String(v||'').trim().replace(',','.');if(!q)return null;return /^\d{1,6}(\.\d{1,10})?$/.test(q)&&Number(q)>0?Number(q):NaN};
const R=c=>c==='UAH'?1:D.rates[c];
const cvr=(a,f,to)=>f===to?a:conv(a,R(f)/R(to));
const uids=new Set();let seq=0;
const uid=()=>{let n=Date.now()*1000+(seq++%1000);while(uids.has(n))n++;uids.add(n);return n};
const validDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(new Date(s+'T00:00:00'));
function parseMoney(str,neg){
  const m=/^(-?)(\d{1,12})(?:\.(\d{1,2}))?$/.exec(String(str).replace(/\s/g,'').replace(',','.'));
  if(!m||(m[1]&&!neg))return null;
  const c=Number(m[2])*100+Number(((m[3]||'')+'00').slice(0,2));
  return m[1]?-c:c;
}
const rnow=(c,base)=>mn(R(c)/R(base));
function norm(d){
  let drop=0;
  const ids=new Set();
  const bals=(Array.isArray(d.bals)?d.bals:[]).filter(b=>b&&typeof b==='object').map((b,i)=>({id:Number.isSafeInteger(b.id)?b.id:0,name:String(b.name||'').slice(0,30)||T[ST.lang].def,cur:CUR[b.cur]?b.cur:'UAH',color:COL.includes(b.color)?b.color:COL[i%COL.length],init:Number.isSafeInteger(b.init)?b.init:0,dn:(b.dn||!String(b.name||'').trim()||DEFN.includes(String(b.name).trim()))?1:0,ty:b.ty,ic:b.ic,ar:b.ar}));
  if(!bals.length)bals.push({id:0,name:T[ST.lang].def,cur:lcur(),color:COL[0],init:0,dn:1,ty:'bank',ic:'🏦',ar:0});
  bals.forEach(b=>{if(!b.id||ids.has(b.id))b.id=uid();ids.add(b.id);uids.add(b.id);if(!TYPES.includes(b.ty))b.ty='bank';if(!ICONS.includes(b.ic))b.ic=TIC[b.ty];b.ar=b.ar?1:0});
  if(bals.every(b=>b.ar))bals[0].ar=0;
  const bm=new Map(bals.map(b=>[b.id,b])),tx=[];
  (Array.isArray(d.tx)?d.tx:[]).forEach(x=>{
    if(!x||typeof x!=='object'){drop++;return}
    const b=bm.get(x.bid)||bals[0],type=['in','out','tin','tout'].includes(x.type)?x.type:null,isT=type==='tin'||type==='tout';
    const cur=x.cur===undefined?'UAH':(CUR[x.cur]?x.cur:null);
    let a=Number.isSafeInteger(x.a)?x.a:(x.a===undefined&&Number.isFinite(Number(x.amt))?Math.round(Number(x.amt)*100):0);
    if(!type||!cur||!(a>0)||!validDate(x.date)){drop++;return}
    let cat=OLD[x.cat]||x.cat;if(x.cat==='Інше'&&type==='in')cat='otherin';
    if(isT)cat='transfer';else if(!(type==='in'?CI:CO).includes(cat))cat=type==='in'?'otherin':'other';
    let rate=x.rate>0?mn(x.rate):0,eq=Number.isSafeInteger(x.eq)&&x.eq>0?x.eq:0,ap=!!x.ap;
    if(cur===b.cur){rate=1;eq=a;ap=false}
    else if(!rate||!eq){rate=rnow(cur,b.cur);eq=conv(a,rate);ap=true}
    const id=Number.isSafeInteger(x.id)&&!ids.has(x.id)?x.id:uid();ids.add(id);uids.add(id);
    tx.push({id,bid:b.id,type,a,cur,cat,note:String(x.note||'').slice(0,200),date:x.date,rate,eq,ap,rs:RSRC.includes(x.rs)?x.rs:'snap',c:Number(x.c)||0,e:Number(x.e)||0,gid:Number.isSafeInteger(x.gid)&&x.gid>0?x.gid:0,trate:x.trate>0?mn(x.trate):0,trs:RSRC.includes(x.trs)?x.trs:'snap'});
  });
  const gs={};tx.forEach(x=>{if(x.gid&&(x.type==='tin'||x.type==='tout')){const q=gs[x.gid]||(gs[x.gid]={tin:0,tout:0});q[x.type]++}});
  tx.forEach(x=>{
    const tr=x.type==='tin'||x.type==='tout',q=gs[x.gid],okp=q&&q.tin===1&&q.tout===1;
    if(tr&&!okp){x.type=x.type==='tin'?'in':'out';x.cat=x.type==='in'?'otherin':'other';x.gid=0;x.trate=0}
    else if(!tr&&x.gid&&!okp)x.gid=0;
  });
  return {bals,tx,drop};
}
let raw=null,o={};
try{raw=localStorage.getItem(K)}catch(e){}
try{o=JSON.parse(raw||'{}')||{}}catch(e){o={};try{localStorage.setItem(K+'-corrupt',raw)}catch(e2){}}
try{if(raw&&!(o.v>=VER)&&!localStorage.getItem(K+'-pre2'))localStorage.setItem(K+'-pre2',raw)}catch(e){}
Object.assign(D,o);
try{const s=JSON.parse(localStorage.getItem(KS)||'null');if(s)Object.assign(ST,s);else{if(o.theme)ST.theme=o.theme;if(o.lang)ST.lang=o.lang}}catch(e){}
if(!T[ST.lang])ST.lang='uk';
if(ST.dc!=='auto'&&!CUR[ST.dc])ST.dc='auto';
if(!['auto','light','dark'].includes(ST.theme))ST.theme='auto';
if(!D.rates||typeof D.rates!=='object')D.rates={};
FOR.forEach(c=>{if(!(D.rates[c]>0))D.rates[c]=DEF[c]});
if(!D.rt||typeof D.rt!=='object'||D.rt.src==='manual')D.rt={src:'snap',ts:'2026-12-08'};
{const n=norm(D);D.bals=n.bals;D.tx=n.tx;dropped=n.drop}
D.v=VER;if(D.view!=='sep')D.view='all';if(!CUR[D.cur])D.cur='UAH';
if(!D.bals.some(b=>b.id===D.act))D.act=D.bals[0].id;
const saveD=()=>{try{localStorage.setItem(K,JSON.stringify(D));saveFail=false;return true}catch(e){if(!saveFail)toast(t('saveErr'));saveFail=true;return false}};
const saveS=()=>{try{localStorage.setItem(KS,JSON.stringify(ST))}catch(e){}};
saveD();saveS();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
if(dropped)setTimeout(()=>toast(t('dropped',dropped)),600);
/* ---- допоміжне ---- */
const dcur=()=>CUR[ST.dc]?ST.dc:B().cur;
const bn=b=>b.dn?t('def'):b.name;
const B=()=>D.bals.find(b=>b.id===D.act)||D.bals[0];
const fm=(c,cu)=>(c/100).toLocaleString(LOC[ST.lang],{minimumFractionDigits:2,maximumFractionDigits:2})+' '+CUR[cu];
const fr=(n,cu)=>n.toLocaleString(LOC[ST.lang],{maximumFractionDigits:n<1?6:4})+' '+CUR[cu];
const pf=n=>n.toLocaleString(LOC[ST.lang],{maximumFractionDigits:1})+'%';
const sg=n=>(n>0?'+':n<0?'−':'')+'';
const cn=k=>t('c_'+k);
const isTr=x=>x.type==='tin'||x.type==='tout';
const catLabel=x=>{
  if(!isTr(x))return cn(x.cat);
  const q=D.tx.find(z=>z.gid===x.gid&&z.id!==x.id&&isTr(z)),qb=q&&D.bals.find(z=>z.id===q.bid);
  return cn('transfer')+(qb?(x.type==='tout'?' → ':' ← ')+bn(qb):'');
};
function applyTheme(){
  if(ST.theme==='auto')document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme',ST.theme);
  const dark=ST.theme==='dark'||(ST.theme==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=dark?'#0b100e':'#f2f5f3';
}
/* Усі суми — цілі в мінорних одиницях (копійки/центи). eq — еквівалент у валюті рахунку за курсом на момент запису. */
function calc(b,ymv,dc){
  dc=dc||b.cur;
  const end=ymv+'-31',start=ymv+'-01',P={};
  const g=c=>P[c]||(P[c]={open:c===b.cur?b.init:0,close:c===b.cur?b.init:0,inc:0,out:0,tr:0,by:{}});
  const cvt=x=>dc===b.cur?x.eq:(x.cur===dc?x.a:cvr(x.eq,b.cur,dc));
  const i0=dc===b.cur?b.init:cvr(b.init,b.cur,dc);
  const H={open:i0,close:i0,inc:0,out:0,tr:0,by:{}};
  D.tx.forEach(x=>{
    if(x.bid!==b.id||x.date>end)return;
    const s=(x.type==='in'||x.type==='tin')?1:-1,p=g(x.cur),hv=cvt(x);
    H.close+=s*hv;p.close+=s*x.a;
    if(x.date<start){H.open+=s*hv;p.open+=s*x.a}
    else if(x.type==='in'||x.type==='out'){
      const k=s>0?'inc':'out';H[k]+=hv;p[k]+=x.a;
      if(s<0){H.by[x.cat]=(H.by[x.cat]||0)+hv;p.by[x.cat]=(p.by[x.cat]||0)+x.a}
    }
    else if(isTr(x)){H.tr+=s*hv;p.tr+=s*x.a}
  });
  g(b.cur);
  H.now=Object.entries(P).reduce((z,[c,p])=>z+cvr(p.close,c,dc),0);
  return {H,P};
}
const monthList=b=>D.tx.filter(x=>x.bid===b.id&&x.date.startsWith(ym)).sort((a,c)=>a.date.localeCompare(c.date)||a.c-c.c||a.id-c.id);
const seg=(items,cur,a)=>`<div class="seg">${items.map(([v,l])=>`<button data-a="${a}" data-v="${v}" class="${v===cur?'on':''}">${l}</button>`).join('')}</div>`;
const segS=h=>h.replace('class="seg"','class="seg" style="margin:8px 0 0;box-shadow:none;background:var(--bg)"');
/* ---- блоки ---- */
function tbl(rows,useEq,c,lbl,open,base,b){
  let run=open,inc=0,out=0;
  let h=`<div class="card"><h3>${lbl}</h3><div class="tw"><table><thead><tr><th>${t('date')}</th><th>${t('cat')}</th><th>${t('in')}</th><th>${t('ex')}</th><th>${t('colB')}</th></tr></thead><tbody><tr class="o"><td></td><td>${t('open')}</td><td></td><td></td><td>${fm(open,c)}</td></tr>`;
  rows.forEach(x=>{
    const isIn=x.type==='in'||x.type==='tin',trn=isTr(x),v=useEq?(c===b.cur?x.eq:(x.cur===c?x.a:cvr(x.eq,b.cur,c))):x.a;
    run+=isIn?v:-v;if(!trn){if(isIn)inc+=v;else out+=v}
    const sub=useEq&&x.cur!==c?`<small>${fm(x.a,x.cur)}${c===b.cur?` × ${fr(x.rate,base)}${x.ap?' ≈':''}`:' ≈'}</small>`:'';
    h+=`<tr data-a="txd" data-id="${x.id}"><td>${x.date.slice(8)}.${x.date.slice(5,7)}</td><td>${esc(catLabel(x))}${x.note?`<small>${esc(x.note)}</small>`:''}</td><td class="${trn?'mut':'in'}">${isIn?fm(v,c)+sub:''}</td><td class="${trn?'mut':'out'}">${isIn?'':fm(v,c)+sub}</td><td class="${run<0?'out':''}">${fm(run,c)}</td></tr>`;
  });
  return h+`</tbody><tfoot><tr><td colspan="2">${t('tot')}</td><td class="in">${fm(inc,c)}</td><td class="out">${fm(out,c)}</td><td class="${run<0?'out':''}">${fm(run,c)}</td></tr></tfoot></table></div></div>`;
}
function status(){
  const r=D.rt;let s;
  if(busy)return t('sBusy');
  if(r.src==='live'){
    s=t('sLive',new Date(r.ts).toLocaleString(LOC[ST.lang],{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}));
    if(r.pts)s+=' · '+t('pdate',new Date(r.pts).toLocaleDateString(LOC[ST.lang]));
    s+=r.by==='nbu'?' · НБУ / NBU':' · <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener" style="color:inherit">ExchangeRate-API</a>';
    if(Date.now()-new Date(r.ts)>864e5)s+=' · '+t('stale');
  }else s=t('sSnap');
  if(rerr)s=t(rerr===2?'sOff':'sErr')+' · '+s;
  return s;
}
function capital(X){
  const items=D.bals.map(b=>({b,v:calc(b,ym,X).H.now}));let as=0,li=0;
  items.forEach(i=>{if(i.v>=0)as+=i.v;else li-=i.v});
  return {items,assets:as,liab:li,net:as-li};
}
const optC=(sel,dis)=>`<select id="mc"${dis?' disabled':''}>`+CK.map(c=>`<option value="${c}"${c===sel?' selected':''}>${CUR[c]} ${esc(t(c))}</option>`).join('')+'</select>';
const recRow=(x,b,acc)=>`<div class="rec" data-a="txd" data-id="${x.id}"><div>${esc(catLabel(x))}${x.note?` · ${esc(x.note)}`:''}<small>${acc?`${b.ic} ${esc(bn(b))} · `:''}${x.date.slice(8)}.${x.date.slice(5,7)}${x.cur!==b.cur?` · ${x.ap?'≈ ':''}${fm(x.eq,b.cur)} · ×${fr(x.rate,b.cur)}`:''}</small></div><b class="${isTr(x)?'mut':x.type==='in'?'in':'out'}">${x.type==='in'||x.type==='tin'?'+':'−'}${fm(x.a,x.cur)}</b></div>`;
/* ---- вкладки ---- */
function tabBal(){
  const dc=dcur(),C=capital(dc),vals=new Map(C.items.map(i=>[i.b.id,i.v]));
  const card=x=>{
    const {H}=calc(x,ym),on=x.id===D.act,v=vals.get(x.id);
    const sh=v<0?t('liabB'):t('shareA')+' '+(v>0&&C.assets>0?pf(v/C.assets*100):'—');
    return `<div class="card bc${on?' on':''}${x.ar?' arch':''}" style="--bc:${x.color}" data-a="pick" data-id="${x.id}"><div class="row"><div class="ah"><span class="ico">${x.ic}</span><div><b>${esc(bn(x))}</b><div class="lbl">${esc(t('ty_'+x.ty))} · ${esc(t(x.cur))} ${CUR[x.cur]}</div></div></div>${on?`<span class="badge">✓ ${t('act')}</span>`:''}</div>
    <div class="bnum ${H.now<0?'out':''}">${fm(H.now,x.cur)}</div>
    <div class="lbl">${t('init')}: ${fm(x.init,x.cur)} · ${sh}</div>
    <div class="lbl" style="margin-top:4px">▲ ${fm(H.inc,x.cur)} &nbsp; ▼ ${fm(H.out,x.cur)}</div>
    <div class="qa"><button data-a="hist" data-id="${x.id}">${t('hist')}</button><button data-a="edit" data-id="${x.id}">${t('edit')}</button>${on&&!x.ar?`<button class="pri" data-a="tab" data-t="add">＋ ${t('add')}</button>`:''}</div></div>`;
  };
  const row=(l,v,c)=>`<div class="row" style="padding:5px 0"><span>${l}</span><b class="${c||''}">${v}</b></div>`;
  let h=`<div class="ptitle">${t('bt')}</div><p class="sub">${t('bs')}</p><div class="card">${row(t('assets'),fm(C.assets,dc))}${row(t('liab'),(C.liab?'−':'')+fm(C.liab,dc),'out')}<div style="border-top:1px solid var(--line);margin:4px 0"></div>${row(t('capNet'),fm(C.net,dc),C.net<0?'out':'')}<div class="lbl">${t('capN')}</div></div>`;
  h+=`<div class="agrid">${D.bals.filter(z=>!z.ar).map(card).join('')}</div><button class="main" data-a="new">＋ ${t('bnew')}</button>`;
  const arch=D.bals.filter(z=>z.ar);
  if(arch.length)h+=`<h3 style="margin:20px 0 4px">${t('archived')}</h3><p class="sub">${t('arInfo')}</p><div class="agrid">`+arch.map(card).join('')+'</div>';
  return h;
}
/* ---- Dashboard ---- */
let dp={m:'month',wk:tod(),yr:new Date().getFullYear(),from:'',to:''},ds=0,dcat='',cser=[],cdc='UAH';
const PAL=['#2f7d68','#3b6fb6','#d49a2a','#c4553d','#8a5fb3','#4fb596','#d9779f','#6b7280','#9bbf4a'];
const sgn=x=>(x.type==='in'||x.type==='tin')?1:-1;
const fmtD=d=>d.slice(8)+'.'+d.slice(5,7)+'.'+d.slice(0,4);
const isoD=d=>d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
const addDays=(d,n)=>{const x=new Date(d+'T00:00:00');x.setDate(x.getDate()+n);return isoD(x)};
const dayDiff=(a,b)=>Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/864e5);
function range(){
  const T=tod();
  if(dp.m==='month'){const y=+ym.slice(0,4),m=+ym.slice(5,7);return {from:ym+'-01',to:ym+'-'+p(new Date(y,m,0).getDate())}}
  if(dp.m==='week'){const k=(new Date(dp.wk+'T00:00:00').getDay()+6)%7,a=addDays(dp.wk,-k);return {from:a,to:addDays(a,6)}}
  if(dp.m==='year')return {from:dp.yr+'-01-01',to:dp.yr+'-12-31'};
  if(dp.m==='custom'){let f=validDate(dp.from)?dp.from:T,e=validDate(dp.to)?dp.to:T;if(f>e){const z=f;f=e;e=z}return {from:f,to:e}}
  let f=T,e=T;D.tx.forEach(x=>{if(x.date<f)f=x.date;if(x.date>e)e=x.date});return {from:f,to:e};
}
function natMap(upto){
  const M=new Map(D.bals.map(b=>[b.id,{[b.cur]:b.init}]));
  D.tx.forEach(x=>{if(x.date<=upto){const m=M.get(x.bid);if(m)m[x.cur]=(m[x.cur]||0)+sgn(x)*x.a}});
  return M;
}
const valN=(n,X)=>Object.entries(n).reduce((z,[c,v])=>z+cvr(v,c,X),0);
const ddc=()=>CUR[ST.dc]?ST.dc:((D.bals.find(z=>z.id===ds)||B()).cur);
function chartSvg(ser,dc){
  cser=ser;cdc=dc;
  if(ser.length===1)ser.push(Object.assign({},ser[0]));
  const W=320,H=130,L=6,Rr=6,T0=10,Bt=6;
  let lo=Math.min(...ser.map(z=>z.v)),hi=Math.max(...ser.map(z=>z.v));
  if(lo===hi){lo-=100;hi+=100}else{const pd=(hi-lo)*0.1;lo-=pd;hi+=pd}
  const X=i=>L+(W-L-Rr)*i/(ser.length-1),Y=v=>T0+(H-T0-Bt)*(1-(v-lo)/(hi-lo));
  ser.forEach((z,i)=>{z.x=+X(i).toFixed(2);z.y=+Y(z.v).toFixed(2)});
  const line=ser.map((z,i)=>(i?'L':'M')+z.x+' '+z.y).join(' '),last=ser[ser.length-1],first=ser[0];
  const zero=lo<0&&hi>0?`<line class="zl" x1="${L}" x2="${W-Rr}" y1="${Y(0).toFixed(2)}" y2="${Y(0).toFixed(2)}"/>`:'';
  const mxv=Math.max(...ser.map(z=>z.v)),mnv=Math.min(...ser.map(z=>z.v));
  const grid=[.25,.5,.75].map(f=>{const y=(T0+(H-T0-Bt)*f).toFixed(1);return `<line class="gl" x1="${L}" x2="${W-Rr}" y1="${y}" y2="${y}"/>`}).join('');
  const ax=`<text class="ax" x="${L+1}" y="${(Y(mxv)-2).toFixed(1)}">${fm(mxv,dc)}</text>`+(mnv!==mxv?`<text class="ax" x="${L+1}" y="${(Y(mnv)+9).toFixed(1)}">${fm(mnv,dc)}</text>`:'');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('chartT'))}"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--acc);stop-opacity:.35"/><stop offset="1" style="stop-color:var(--acc);stop-opacity:0"/></linearGradient></defs>${grid}${zero}<path d="${line} L${last.x} ${H-Bt} L${first.x} ${H-Bt} Z" fill="url(#cg)"/><path class="cl" pathLength="1" d="${line}"/>${ax}<line id="cm" class="cm" x1="0" x2="0" y1="${T0}" y2="${H-Bt}" style="display:none"/><circle id="cd" class="cd" r="3.5" style="display:none"/></svg><div class="lbl cmeta"><span>${fmtD(first.d)}</span><b id="cl">${fm(last.v,dc)}</b><span>${fmtD(last.d)}</span></div>`;
}
function chartHit(e){
  const sv=e.target&&e.target.closest?e.target.closest('.chart'):null;if(!sv||cser.length<2)return;
  const r=sv.getBoundingClientRect(),f=Math.min(1,Math.max(0,(e.clientX-r.left)/(r.width||1))),z=cser[Math.round(f*(cser.length-1))];
  const m=$('#cm'),d=$('#cd'),l=$('#cl');if(!m||!d||!l)return;
  m.setAttribute('x1',z.x);m.setAttribute('x2',z.x);m.style.display='';d.setAttribute('cx',z.x);d.setAttribute('cy',z.y);d.style.display='';
  l.textContent=fmtD(z.d)+' · '+fm(z.v,cdc);
}
function donut(by,out,dc){
  const rows=Object.entries(by).sort((a,b)=>b[1]-a[1]);
  if(!(out>0))return `<div class="empty">${t('noExp')}</div>`;
  const col=k=>PAL[Math.max(0,CO.indexOf(k))%PAL.length];
  let acc=0;
  const sl=rows.map(([k,v])=>{const pc=v/out*100,o=25-acc;acc+=pc;return `<circle class="sl${dcat===k?' on':''}" style="opacity:${dcat&&dcat!==k?.3:1}" cx="21" cy="21" r="15.9155" fill="none" stroke="${col(k)}" stroke-width="${dcat===k?7:5.5}" stroke-dasharray="${pc.toFixed(3)} ${(100-pc).toFixed(3)}" stroke-dashoffset="${o.toFixed(3)}" data-a="dcat" data-v="${k}"/>`}).join('');
  return `<div class="dn"><svg class="donut" viewBox="0 0 42 42" role="img" aria-label="${esc(t('pieT'))}">${sl}</svg><div class="dnc"><small>${t('exs')}</small><b>${fm(out,dc)}</b></div></div>`+rows.map(([k,v])=>`<button class="lg${dcat===k?' on':''}" data-a="dcat" data-v="${k}"><i style="background:${col(k)}"></i><span>${esc(cn(k))}</span><b>${fm(v,dc)}</b><em>${pf(v/out*100)}</em></button>`).join('');
}
const monthName=k=>new Date(+k.slice(0,4),+k.slice(5,7)-1,1).toLocaleDateString(LOC[ST.lang],{month:'long',year:'numeric'});
function perLab(r,m){m=m||dp.m;return m==='month'?monthName(r.from):m==='week'?fmtD(r.from).slice(0,5)+' – '+fmtD(r.to):m==='year'?r.from.slice(0,4):m==='all'?t('dAll'):fmtD(r.from)+' – '+fmtD(r.to)}
function periodBar(r){
  const lab=perLab(r);
  const nav=(dp.m==='month'||dp.m==='week'||dp.m==='year')?`<div class="mnav"><button class="ib" data-a="dnav" data-v="-1" aria-label="${t('prevP')}">‹</button><b>${lab}</b><button class="ib" data-a="dnav" data-v="1" aria-label="${t('nextP')}">›</button></div>`:(dp.m==='custom'?`<div class="two"><div><label for="df">${t('dFrom')}</label><input id="df" type="date" value="${r.from}"></div><div><label for="dto">${t('dTo')}</label><input id="dto" type="date" value="${r.to}"></div></div>`:`<div class="mnav"><b>${lab}</b></div>`);
  const chips=`<div class="hs2"><button class="chip${ds?'':' on'}" data-a="dscope" data-id="0">${t('allAcc')}</button>${D.bals.filter(z=>!z.ar||z.id===ds).map(z=>`<button class="chip${ds===z.id?' on':''}" data-a="dscope" data-id="${z.id}">${z.ic} ${esc(bn(z))}</button>`).join('')}</div>`;
  return `<div class="dtop">${seg([['month',t('dMon')],['week',t('dWeek')],['year',t('dYear')],['all',t('dAll')],['custom',t('dCust')]],dp.m,'dmode')}${nav}${chips}</div>`;
}
function capSeries(accs,dc,r){
  const ids=new Set(accs.map(z=>z.id));
  const all=D.tx.filter(x=>ids.has(x.bid)&&x.date<=r.to).sort((a,b)=>a.date.localeCompare(b.date)||a.c-b.c);
  const nat={};accs.forEach(b=>{nat[b.cur]=(nat[b.cur]||0)+b.init});
  let k=0;while(k<all.length&&all[k].date<r.from){const x=all[k++];nat[x.cur]=(nat[x.cur]||0)+sgn(x)*x.a}
  const nd=dayDiff(r.from,r.to),st=Math.max(1,Math.ceil(nd/60)),ser=[];
  for(let o=0;;o+=st){
    const d=addDays(r.from,Math.min(o,nd));
    while(k<all.length&&all[k].date<=d){const x=all[k++];nat[x.cur]=(nat[x.cur]||0)+sgn(x)*x.a}
    ser.push({d,v:valN(nat,dc)});if(o>=nd)break;
  }
  return ser;
}
function tabDash(){
  const r=range(),dc=ddc(),T=tod(),bm=new Map(D.bals.map(z=>[z.id,z]));
  if(ds&&!bm.has(ds))ds=0;
  const accs=ds?[bm.get(ds)]:D.bals,ids=new Set(accs.map(z=>z.id));
  const closeM=natMap(r.to),openM=natMap(addDays(r.from,-1)),nowM=natMap(T);
  const hv=x=>{const b=bm.get(x.bid);return dc===b.cur?x.eq:(x.cur===dc?x.a:cvr(x.eq,b.cur,dc))};
  let inc=0,out=0,tr=0,apn=0,hist=accs.reduce((z,b)=>z+cvr(b.init,b.cur,dc),0);const by={},txs=[];
  D.tx.forEach(x=>{
    if(!ids.has(x.bid)||x.date>r.to)return;
    const v=hv(x),sg=sgn(x);hist+=sg*v;if(x.ap)apn++;
    if(x.date>=r.from){txs.push(x);if(x.type==='in')inc+=v;else if(x.type==='out'){out+=v;by[x.cat]=(by[x.cat]||0)+v}else tr+=sg*v}
  });
  let as=0,li=0;accs.forEach(b=>{const v=valN(closeM.get(b.id),dc);if(v>=0)as+=v;else li-=v});
  const net=as-li,open=accs.reduce((z,b)=>z+valN(openM.get(b.id),dc),0),delta=net-open,sal=inc-out;
  const allAs=D.bals.reduce((z,b)=>{const v=valN(closeM.get(b.id),dc);return z+(v>0?v:0)},0);
  const liq=b=>!b.ar&&(b.ty==='bank'||b.ty==='cash');
  let daily=null;
  if(r.from<=T&&T<=r.to&&accs.some(liq)){
    const lq=accs.filter(liq).reduce((z,b)=>{const v=valN(nowM.get(b.id),dc);return z+(v>0?v:0)},0);
    daily=Math.floor(lq/(dayDiff(T,r.to)+1));
  }
  const ser=capSeries(accs,dc,r);
  const hasData=D.tx.some(x=>ids.has(x.bid))||accs.some(b=>b.init);
  /* заголовок і фільтри */
  const scope=ds?`${bm.get(ds).ic} ${esc(bn(bm.get(ds)))}`:t('allAcc');
  const dpct=open!==0?pf(delta/Math.abs(open)*100):'—';
  const hero=`<section class="hero full"><div class="hl">${t('capTot')} · ${scope}</div><div class="hbig">${fm(net,dc)}</div>
  <div class="hrow"><span>${t('assets')} ${fm(as,dc)}</span><span>${t('liab')} ${li?'−':''}${fm(li,dc)}</span></div>
  <div class="hs" style="margin-top:6px">${t('dchg')}: ${delta>0?'+':''}${fm(delta,dc)} (${dpct})</div>${hist!==net?`<div class="hs">${t('histBal',fm(hist,dc))}</div>`:''}
  <div class="hs" style="margin-top:12px">${t('cap5')}</div><div class="five">${CK.map(X=>{const v=accs.reduce((z,b)=>z+valN(closeM.get(b.id),X),0);return `<button class="ft${X===dc?' on':''}" data-a="dcc" data-v="${X}"><small>${X}</small><b>${fm(v,X)}</b></button>`}).join('')}</div></section>`;
  const kp=(l,v,c,sub)=>`<div class="kpi"><small>${l}</small><b class="${c||''}">${v}</b>${sub?`<small>${sub}</small>`:''}</div>`;
  const kpis=`<div class="kpis full">${kp(t('incs'),fm(inc,dc),'in')}${kp(t('exs'),fm(out,dc),'out')}${kp(t('kNet'),(sal>0?'+':'')+fm(sal,dc),sal<0?'out':sal>0?'in':'')}${kp(t('kSpent'),inc>0?pf(out/inc*100):'—')}${kp(t('kSave'),inc>0?pf(sal/inc*100):'—',sal<0?'out':'')}${kp(t('kDaily'),daily==null?'—':fm(daily,dc),'',daily==null?'':t('dailyN'))}${tr!==0?kp(t('trfL'),(tr>0?'+':'')+fm(tr,dc)):''}</div>`;
  const rows=txs.filter(x=>!dcat||(x.type==='out'&&x.cat===dcat)).sort((a,b)=>b.date.localeCompare(a.date)||b.c-a.c||b.id-a.id).slice(0,dcat?40:8);
  const recent=`<div class="card span2"><div class="row"><h3>${t('recT')}</h3>${dcat?`<button class="lnk" data-a="dcat" data-v="${dcat}">${esc(t('catF',cn(dcat)))} ✕</button>`:''}</div>`+(rows.length?rows.map(x=>recRow(x,bm.get(x.bid),!ds)).join(''):`<div class="empty">${t('noData')}</div>`)+'</div>';
  const accRow=b=>{const v=valN(closeM.get(b.id),dc),vn=valN(closeM.get(b.id),b.cur);return `<button class="ar2${ds===b.id?' on':''}${b.ar?' arch':''}" style="--bc:${b.color}" data-a="dscope" data-id="${b.id}"><span class="ico">${b.ic}</span><span class="an"><b>${esc(bn(b))}</b><small>${esc(t('ty_'+b.ty))} · ${CUR[b.cur]}${b.ar?' · '+t('archived'):''}</small></span><span class="av"><b class="${vn<0?'out':''}">${fm(vn,b.cur)}</b><small>${v<0?t('liabB'):(v>0&&allAs>0?pf(v/allAs*100):'—')}</small></span></button>`};
  const rates=`<div class="card full"><div class="row"><h3>${t('rates')}</h3><button class="lnk" data-a="upd">↻ ${t('upd')}</button></div><div class="rg">${CK.filter(c=>c!==dc).map(c=>`<div class="rt"><span>1 ${CUR[c]}</span><b>${fr(rnow(c,dc),dc)}</b></div>`).join('')}</div><div class="lbl">${status()}</div>${apn?`<div class="lbl" style="margin-top:6px">≈ ${t('apN',apn)}</div>`:''}</div>`;
  return `${periodBar(r)}<div class="dgrid">${hero}${kpis}
  <div class="card span2"><h3>${t('chartT')}</h3>${hasData?chartSvg(ser,dc):`<div class="empty">${t('noData')}</div>`}</div>
  <div class="card"><h3>${t('pieT')}</h3>${donut(by,out,dc)}</div>
  <div class="card"><h3>${t('accsT')}</h3>${D.bals.map(accRow).join('')}</div>${recent}${rates}</div>`;
}
function tabTr(b){
  const sg3=editG?'':seg([['in',t('in')],['out',t('ex')],['tr',t('trf')]],ft,'type');
  if(!editG&&D.bals.filter(z=>!z.ar).length<2)return `<div class="card">${sg3}<div class="empty">${t('needTwo')}</div><button class="main" data-a="new">＋ ${t('bnew')}</button></div>`;
  if(!D.bals.some(z=>z.id===draft.from))draft.from=(b.ar?D.bals.find(z=>!z.ar)||b:b).id;
  if(draft.to===draft.from||!D.bals.some(z=>z.id===draft.to))draft.to=(D.bals.find(z=>!z.ar&&z.id!==draft.from)||D.bals.find(z=>z.id!==draft.from)||{}).id;
  const fa=D.bals.find(z=>z.id===draft.from),ta=D.bals.find(z=>z.id===draft.to),fx=fa.cur!==ta.cur;
  const chips=(k,sel)=>`<div class="chips">${D.bals.filter(z=>!z.ar||z.id===sel).map(z=>`<button class="chip${z.id===sel?' on':''}" data-a="${k}" data-id="${z.id}">${esc(bn(z))} · ${CUR[z.cur]}</button>`).join('')}</div>`;
  return `<div class="card">${editG?`<h3>${t('editing')}</h3>`:''}${sg3}
  <label style="margin-top:${editG?'14':'0'}px">${t('from')}</label>${chips('tfrom',fa.id)}
  <label>${t('to')}</label>${chips('tto',ta.id)}
  <label for="amt">${t('sentA')} (${CUR[fa.cur]})</label><input id="amt" class="amt" type="text" inputmode="decimal" placeholder="0" value="${esc(draft.amt)}">
  ${fx?`<label for="rv">${t('recvA')} (${CUR[ta.cur]})</label><input id="rv" type="text" inputmode="decimal" placeholder="0" value="${esc(draft.recv||'')}">
  <label for="rt">${t('rateTr')}</label><input id="rt" type="text" inputmode="decimal" placeholder="${esc(String(rnow(fa.cur,ta.cur)))}" value="${esc(draft.rate||'')}"><div class="lbl">1 ${CUR[fa.cur]} = ${fr(rnow(fa.cur,ta.cur),ta.cur)} · ${t('rateTrH')}</div>`:''}
  <label for="fee">${t('fee')} (${CUR[fa.cur]})</label><input id="fee" type="text" inputmode="decimal" placeholder="0" value="${esc(draft.fee||'')}">
  <label for="dt">${t('date')}</label><input id="dt" type="date" value="${draft.date}">
  <label for="nt">${t('note')}</label><input id="nt" type="text" maxlength="200" placeholder="${esc(t('ph'))}" value="${esc(draft.note)}">
  <button class="main" data-a="add">${editG?t('save'):t('trDo')}</button>${editG?`<button class="sec" data-a="cedit">${t('cancel')}</button>`:''}</div>`;
}
/* ---- Аналітика ---- */
let af='',ad='',ast={e:{c:'s',d:-1},i:{c:'s',d:-1}};
const CATCOL=k=>PAL[Math.max(0,[...CO,...CI].indexOf(k))%PAL.length],CURCOL={PLN:'#2f7d68',UAH:'#3b6fb6',EUR:'#d49a2a',USD:'#c4553d',GBP:'#8a5fb3'};
function prevRange(r){
  if(dp.m==='all')return null;
  if(dp.m==='month'){const y=+r.from.slice(0,4),m=+r.from.slice(5,7),py=m===1?y-1:y,pm=m===1?12:m-1;return {from:py+'-'+p(pm)+'-01',to:py+'-'+p(pm)+'-'+p(new Date(py,pm,0).getDate())}}
  if(dp.m==='year')return {from:(dp.yr-1)+'-01-01',to:(dp.yr-1)+'-12-31'};
  const L=dayDiff(r.from,r.to)+1;return {from:addDays(r.from,-L),to:addDays(r.from,-1)};
}
function flow(r,ids,dc,bm){
  const o={inc:0,out:0,nIn:0,nOut:0,e:{},i:{}};
  D.tx.forEach(x=>{
    if(x.date<r.from||x.date>r.to||!ids.has(x.bid)||(af&&x.cur!==af)||(x.type!=='in'&&x.type!=='out'))return;
    const b=bm.get(x.bid),v=dc===b.cur?x.eq:(x.cur===dc?x.a:cvr(x.eq,b.cur,dc)),w=x.type==='in'?'i':'e',g=o[w][x.cat]||(o[w][x.cat]={s:0,n:0});
    g.s+=v;g.n++;if(x.type==='in'){o.inc+=v;o.nIn++}else{o.out+=v;o.nOut++}
  });
  return o;
}
function monthsList(r){
  let a,b;
  if(dp.m==='year'){a=dp.yr+'-01';b=dp.yr+'-12'}
  else if(dp.m==='all'||dp.m==='custom'){a=r.from.slice(0,7);b=r.to.slice(0,7)}
  else{b=r.to.slice(0,7);const y=+b.slice(0,4),m=+b.slice(5,7)-11;a=(m<1?y-1:y)+'-'+p(m<1?m+12:m)}
  const L=[];let y=+a.slice(0,4),m=+a.slice(5,7);
  while((y+'-'+p(m))<=b&&L.length<240){L.push(y+'-'+p(m));if(++m>12){m=1;y++}}
  return L.slice(-36);
}
function pie(items,total,dc,center,kind,sel){
  if(!(total>0)||!items.length)return `<div class="empty">${t('noData')}</div>`;
  let acc=0;
  const sl=items.map(z=>{const pc=z.v/total*100,o=25-acc,key=kind+':'+z.k;acc+=pc;return `<circle class="sl" style="opacity:${sel&&sel!==key?.3:1}" cx="21" cy="21" r="15.9155" fill="none" stroke="${z.col}" stroke-width="${sel===key?7:5.5}" stroke-dasharray="${pc.toFixed(3)} ${(100-pc).toFixed(3)}" stroke-dashoffset="${o.toFixed(3)}" data-a="adrill" data-v="${key}"/>`}).join('');
  return `<div class="dn"><svg class="donut" viewBox="0 0 42 42" role="img">${sl}</svg><div class="dnc"><small>${center[0]}</small><b>${center[1]}</b></div></div>`+items.map(z=>`<button class="lg${sel===kind+':'+z.k?' on':''}" data-a="adrill" data-v="${kind}:${z.k}"><i style="background:${z.col}"></i><span>${z.label}</span><b>${fm(z.v,dc)}</b><em>${pf(z.v/total*100)}</em></button>`).join('');
}
function barsSvg(ml,mon,dc){
  const mx=Math.max(0,...ml.map(k=>Math.max(mon[k].i,mon[k].o)));
  if(!(mx>0))return `<div class="empty">${t('noData')}</div>`;
  const n=ml.length,W=Math.max(300,n*28),H=140,T0=8,B0=22,st=(W-10)/n,bw=Math.min(9,st*.34),hh=H-T0-B0;
  const hs=v=>v>0?Math.max(1,hh*v/mx):0;
  let g='';
  ml.forEach((k,i)=>{
    const cx=5+st*(i+.5),sel=ad==='m:'+k;
    g+=(sel?`<rect class="bsel" x="${(cx-st/2).toFixed(1)}" y="0" width="${st.toFixed(1)}" height="${H-B0+4}" rx="4"/>`:'')+`<rect class="bi" x="${(cx-bw-1).toFixed(1)}" y="${(T0+hh-hs(mon[k].i)).toFixed(1)}" width="${bw.toFixed(1)}" height="${hs(mon[k].i).toFixed(1)}" rx="1.5"/><rect class="bo" x="${(cx+1).toFixed(1)}" y="${(T0+hh-hs(mon[k].o)).toFixed(1)}" width="${bw.toFixed(1)}" height="${hs(mon[k].o).toFixed(1)}" rx="1.5"/>`;
    if(n<=12||i%3===0)g+=`<text class="bl" x="${cx.toFixed(1)}" y="${H-7}" text-anchor="middle">${new Date(+k.slice(0,4),+k.slice(5,7)-1,1).toLocaleDateString(LOC[ST.lang],{month:'short'})}${k.endsWith('-01')||i===0?' '+k.slice(2,4):''}</text>`;
    g+=`<rect class="hit" x="${(cx-st/2).toFixed(1)}" y="0" width="${st.toFixed(1)}" height="${H-B0+4}" data-a="adrill" data-v="m:${k}"/>`;
  });
  const k=ad.startsWith('m:')?ad.slice(2):ml[ml.length-1],m=mon[k]||{i:0,o:0},s2=m.i-m.o;
  return `<div class="bw"><svg class="bars" style="min-width:${W}px" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('monT'))}">${g}</svg></div><div class="lbl cmeta"><span>${esc(monthName(k))}</span><span class="in">▲ ${fm(m.i,dc)}</span><span class="out">▼ ${fm(m.o,dc)}</span><b class="${s2<0?'out':s2>0?'in':''}">${s2>0?'+':''}${fm(s2,dc)}</b></div>`;
}
function chgCell(c,pv,upBad,f){
  if(pv==null||(c===0&&pv===0))return ['—',''];
  if(pv===0)return [t('newL'),(c>0)===!upBad?'in':'out'];
  const d=c-pv;if(d===0)return ['0',''];
  return [(d>0?'+':'−')+f(Math.abs(d))+' <small>('+(d>0?'+':'−')+pf(Math.abs(d)/Math.abs(pv)*100)+')</small>',(d>0)===!!upBad?'out':'in'];
}
function catTable(kind,cur,prev,total,dc,upBad){
  const names=[...new Set([...Object.keys(cur),...Object.keys(prev||{})])],stt=ast[kind];
  const rows=names.map(k=>({k,s:(cur[k]||{s:0}).s,n:(cur[k]||{n:0}).n,ps:prev?(prev[k]||{s:0}).s:null}));
  const val={c:r=>cn(r.k).toLowerCase(),s:r=>r.s,p:r=>r.s,n:r=>r.n,d:r=>r.ps==null?0:r.s-r.ps}[stt.c];
  rows.sort((a,b)=>{const x=val(a),y=val(b);return (typeof x==='string'?x.localeCompare(y,LOC[ST.lang]):x-y)*stt.d||a.k.localeCompare(b.k)});
  if(!rows.length)return `<div class="empty">${t('noData')}</div>`;
  const th=(c,l)=>`<th><button class="sh${stt.c===c?' on':''}" data-a="asort" data-v="${kind}:${c}">${l}${stt.c===c?(stt.d>0?' ▲':' ▼'):''}</button></th>`,f=v=>fm(v,dc);
  const tn=rows.reduce((z,r)=>z+r.n,0),tp=prev?Object.values(prev).reduce((z,g)=>z+g.s,0):null,[tc,tk]=chgCell(total,tp,upBad,f);
  return `<div class="tw"><table class="at"><thead><tr>${th('c',t('tCat'))}${th('s',t('tSum'))}${th('p',t('tShare'))}${th('n',t('tCnt'))}${th('d',t('tChg'))}</tr></thead><tbody>`+rows.map(r=>{const[c,k]=chgCell(r.s,r.ps,upBad,f);return `<tr data-a="adrill" data-v="${kind}:${r.k}" class="${ad===kind+':'+r.k?'sel':''}"><td><i class="dot" style="background:${CATCOL(r.k)}"></i>${esc(cn(r.k))}</td><td>${f(r.s)}</td><td>${total>0?pf(r.s/total*100):'—'}</td><td>${r.n}</td><td class="${k}">${c}</td></tr>`}).join('')+`</tbody><tfoot><tr><td>${t('tot')}</td><td>${f(total)}</td><td>${total>0?'100%':'—'}</td><td>${tn}</td><td class="${tk}">${tc}</td></tr></tfoot></table></div>`;
}
function drillCard(r,ids,bm){
  if(!ad)return '';
  const q=ad.indexOf(':'),k=ad.slice(0,q),v=ad.slice(q+1);
  let rows=D.tx.filter(x=>ids.has(x.bid)&&(!af||x.cur===af)),title='';
  if(k==='m'){rows=rows.filter(x=>x.date.startsWith(v)&&(x.type==='in'||x.type==='out'));title=monthName(v)}
  else{
    rows=rows.filter(x=>x.date>=r.from&&x.date<=r.to);
    if(k==='e'){rows=rows.filter(x=>x.type==='out'&&x.cat===v);title=cn(v)}
    else if(k==='i'){rows=rows.filter(x=>x.type==='in'&&x.cat===v);title=cn(v)}
    else if(k==='a'){rows=rows.filter(x=>x.bid===+v);title=bm.get(+v)?bn(bm.get(+v)):''}
    else if(k==='c'){rows=rows.filter(x=>x.cur===v);title=v}
  }
  rows.sort((a,b)=>b.date.localeCompare(a.date)||b.c-a.c||b.id-a.id);
  return `<div class="card full" id="drill"><div class="row"><h3>${esc(t('drillT',title))} · ${rows.length}</h3><button class="lnk" data-a="adrill" data-v="${ad}">✕ ${t('dclr')}</button></div>`+(rows.length?rows.slice(0,60).map(x=>recRow(x,bm.get(x.bid),true)).join(''):`<div class="empty">${t('noData')}</div>`)+'</div>';
}
function tabAna(){
  const r=range(),pr=prevRange(r),dc=ddc(),bm=new Map(D.bals.map(z=>[z.id,z]));
  if(ds&&!bm.has(ds))ds=0;
  const accs=ds?[bm.get(ds)]:D.bals,ids=new Set(accs.map(z=>z.id));
  const cur=flow(r,ids,dc,bm),prev=pr?flow(pr,ids,dc,bm):null,f=v=>fm(v,dc);
  const sal=cur.inc-cur.out,psal=prev?prev.inc-prev.out:null;
  const sr=o=>o&&o.inc>0?(o.inc-o.out)/o.inc*100:null,rate=sr(cur),prate=prev?sr(prev):null;
  const crow=(l,c,pv,fn,upBad)=>{const[x,k]=chgCell(c,pv,upBad,fn);return `<tr><td>${l}</td><td>${fn(c)}</td><td>${pv==null?'—':fn(pv)}</td><td class="${k}">${x}</td></tr>`};
  let srRow;
  if(rate==null||prate==null)srRow=`<tr><td>${t('kSave')}</td><td>${rate==null?'—':pf(rate)}</td><td>${prate==null?'—':pf(prate)}</td><td>—</td></tr>`;
  else{const d=rate-prate;srRow=`<tr><td>${t('kSave')}</td><td>${pf(rate)}</td><td>${pf(prate)}</td><td class="${d>0?'in':d<0?'out':''}">${d===0?'0':(d>0?'+':'−')+Math.abs(d).toLocaleString(LOC[ST.lang],{maximumFractionDigits:1})+' '+t('pp')}</td></tr>`}
  const cmp=`<div class="card full"><h3>${t('cmpT')}</h3>${pr?'':`<div class="lbl">${t('noPrev')}</div>`}<div class="tw"><table class="at"><thead><tr><th>${t('cmpH')}</th><th>${perLab(r)}</th><th>${pr?perLab(pr):'—'}</th><th>${t('tChg')}</th></tr></thead><tbody>${crow(t('incs'),cur.inc,prev&&prev.inc,f,false)}${crow(t('exs'),cur.out,prev&&prev.out,f,true)}${crow(t('kNet'),sal,psal,f,false)}${srRow}${crow(t('opsN'),cur.nIn+cur.nOut,prev&&prev.nIn+prev.nOut,String,false)}</tbody></table></div></div>`;
  const items=(g,kind)=>Object.entries(g).filter(([,z])=>z.s>0).sort((a,b)=>b[1].s-a[1].s).map(([k,z])=>({k,label:esc(cn(k)),v:z.s,col:CATCOL(k)}));
  const eCard=`<div class="card"><h3>${t('expC')}</h3>${pie(items(cur.e),cur.out,dc,[t('exs'),f(cur.out)],'e',ad)}</div>`,iCard=`<div class="card"><h3>${t('incC')}</h3>${pie(items(cur.i),cur.inc,dc,[t('incs'),f(cur.inc)],'i',ad)}</div>`;
  const eTab=`<div class="card span2"><h3>${t('expC')} · ${t('tTable')}</h3>${catTable('e',cur.e,prev&&prev.e,cur.out,dc,true)}</div>`,iTab=`<div class="card span2"><h3>${t('incC')} · ${t('tTable')}</h3>${catTable('i',cur.i,prev&&prev.i,cur.inc,dc,false)}</div>`;
  /* розподіл активів на кінець періоду, за актуальними курсами */
  const closeM=natMap(r.to),accV=accs.map(b=>({b,v:valN(closeM.get(b.id),dc)}));
  const aA=accV.filter(z=>z.v>0).sort((a,b)=>b.v-a.v),aT=aA.reduce((z,q)=>z+q.v,0),liab=accV.filter(z=>z.v<0);
  const natT={};aA.forEach(z=>Object.entries(closeM.get(z.b.id)).forEach(([c,v])=>{if(v>0)natT[c]=(natT[c]||0)+v}));
  const cA=CK.filter(c=>natT[c]).map(c=>({c,v:cvr(natT[c],c,dc)})).sort((a,b)=>b.v-a.v),cT=cA.reduce((z,q)=>z+q.v,0);
  const lia=l=>l.length?`<div class="lbl" style="margin-top:8px">${t('liabL')}</div>`+l.map(z=>`<div class="row" style="padding:4px 0"><span>${z.b.ic} ${esc(bn(z.b))}</span><b class="out">−${f(-z.v)}</b></div>`).join(''):'';
  const aCard=`<div class="card"><h3>${t('assAcc')}</h3>${pie(aA.map(z=>({k:z.b.id,label:`${z.b.ic} ${esc(bn(z.b))}`,v:z.v,col:z.b.color})),aT,dc,[t('assets'),f(aT)],'a',ad)}${lia(liab)}</div>`;
  const cCard=`<div class="card"><h3>${t('assCur')}</h3>${pie(cA.map(z=>({k:z.c,label:esc(t(z.c))+' '+CUR[z.c],v:z.v,col:CURCOL[z.c]})),cT,dc,[t('assets'),f(cT)],'c',ad)}</div>`;
  /* місяці */
  const ml=monthsList(r),mon={};ml.forEach(k=>{mon[k]={i:0,o:0}});
  D.tx.forEach(x=>{const m=mon[x.date.slice(0,7)];if(!m||!ids.has(x.bid)||(af&&x.cur!==af)||(x.type!=='in'&&x.type!=='out'))return;const b=bm.get(x.bid),v=dc===b.cur?x.eq:(x.cur===dc?x.a:cvr(x.eq,b.cur,dc));if(x.type==='in')m.i+=v;else m.o+=v});
  const mCard=`<div class="card full"><h3>${t('monT')}</h3>${barsSvg(ml,mon,dc)}</div>`;
  const ser=capSeries(accs,dc,r),has=D.tx.some(x=>ids.has(x.bid))||accs.some(b=>b.init);
  const kCard=`<div class="card full"><h3>${t('capT2')}</h3>${has?chartSvg(ser,dc):`<div class="empty">${t('noData')}</div>`}</div>`;
  const flt=`<div class="dtop" style="margin-top:-4px"><div class="lbl">${t('fCur')}</div><div class="hs2"><button class="chip${af?'':' on'}" data-a="acur" data-v="">${t('allCur')}</button>${CK.map(c=>`<button class="chip${af===c?' on':''}" data-a="acur" data-v="${c}">${CUR[c]} ${c}</button>`).join('')}</div><div class="lbl" style="margin-top:6px">${t('fRep')}</div><div class="hs2">${CK.map(c=>`<button class="chip${c===dc?' on':''}" data-a="dcc" data-v="${c}">${CUR[c]} ${c}</button>`).join('')}</div></div>`;
  return `<div class="ptitle">${t('ana')}</div>${periodBar(r)}${flt}<div class="dgrid">${drillCard(r,ids,bm)}${cmp}${eCard}${eTab}${iCard}${iTab}${aCard}${cCard}${mCard}${kCard}<button class="sec full" data-a="tab" data-t="tbl">${t('histBtn')}</button></div>`;
}
function tabAdd(b){
  if(ft==='tr')return tabTr(b);
  if(b.ar&&!editId)return `<div class="card"><div class="empty">${t('arNote')}</div><button class="main" data-a="edit" data-id="${b.id}">${t('edit')}</button></div>`;
  const cs=ft==='in'?CI:CO;if(!cs.includes(draft.cat))draft.cat=cs[0];if(!CUR[draft.cur])draft.cur=b.cur;
  const ex=editId&&D.tx.find(z=>z.id===editId);
  if(ex&&!D.bals.some(z=>z.id===draft.bid))draft.bid=ex.bid;
  const tb=ex?D.bals.find(z=>z.id===draft.bid):b;
  const rh=draft.cur===tb.cur?'':(ex&&ex.cur===draft.cur&&ex.bid===tb.id?`<div class="lbl">${t('rateThen')}: 1 ${CUR[draft.cur]} = ${fr(ex.rate,tb.cur)}${ex.ap?' ≈':''}</div>`:`<div class="lbl">${t('rateHint',CUR[draft.cur],fr(rnow(draft.cur,tb.cur),tb.cur))}</div>`);
  const rin=draft.cur!==tb.cur?`<label for="rt">${t('rateMan')}</label><input id="rt" type="text" inputmode="decimal" placeholder="${esc(String(rnow(draft.cur,tb.cur)))}" value="${esc(draft.rate||'')}"><div class="lbl">${t(ex?'rateManE':'rateManH')}</div>`:'';
  const accs=ex&&D.bals.length>1?`<label>${t('acc')}</label><div class="chips">${D.bals.filter(z=>!z.ar||z.id===draft.bid).map(z=>`<button class="chip${z.id===draft.bid?' on':''}" data-a="pbid" data-id="${z.id}">${esc(bn(z))} · ${CUR[z.cur]}</button>`).join('')}</div>`:'';
  return `<div class="card">${editId?`<h3>${t('editing')}</h3>`:''}${seg(editId?[['in',t('in')],['out',t('ex')]]:[['in',t('in')],['out',t('ex')],['tr',t('trf')]],ft,'type')}${accs}
  <label for="amt"${accs?'':' style="margin-top:0"'}>${t('amt')}</label><input id="amt" class="amt" type="text" inputmode="decimal" placeholder="0" value="${esc(draft.amt)}">
  <label>${t('cur')}</label><div class="chips">${CK.map(c=>`<button class="chip${c===draft.cur?' on':''}" data-a="pcur" data-v="${c}">${CUR[c]} ${c}</button>`).join('')}</div>${rh}${rin}
  <label>${t('cat')}</label><div class="chips">${cs.map(c=>`<button class="chip${c===draft.cat?' on':''}" data-a="pcat" data-v="${c}">${esc(cn(c))}</button>`).join('')}</div>
  <label for="dt">${t('date')}</label><input id="dt" type="date" value="${draft.date}">
  <label for="nt">${t('note')}</label><input id="nt" type="text" maxlength="200" placeholder="${esc(t('ph'))}" value="${esc(draft.note)}">
  <button class="main" data-a="add">${editId?t('save'):t('add')}</button>${editId?`<button class="sec" data-a="cedit">${t('cancel')}</button>`:''}</div>`;
}
function tabTbl(b){
  const dc=dcur(),{H,P}=calc(b,ym,dc),base=b.cur,sep=D.view==='sep',list=monthList(b);
  let h=seg([['all',t('vAll',CUR[dc])],['sep',t('vSep')]],D.view,'view');
  if(!list.length&&!H.open)return h+`<div class="card"><div class="empty">${t('nom')}</div></div>`;
  if(sep)CK.filter(c=>P[c]&&(list.some(x=>x.cur===c)||P[c].open)).forEach(c=>{h+=tbl(list.filter(x=>x.cur===c),false,c,esc(t(c))+' '+CUR[c],P[c].open,base,b)});
  else h+=tbl(list,true,dc,esc(bn(b))+' · '+CUR[dc],H.open,base,b);
  return h;
}
function tabSet(){
  return `<div class="sgrid"><div class="card"><h3>${t('theme')}</h3>${segS(seg([['auto',t('tA')],['light',t('tL')],['dark',t('tD')]],ST.theme,'theme'))}</div>
  <div class="card"><h3>${t('lang')}</h3>${segS(seg([['uk','Українська'],['en','English'],['pl','Polski']],ST.lang,'lang'))}</div>
  <div class="card"><h3>${t('dcur')}</h3><div class="lbl">${t('dcn')}</div>${segS(seg([['auto','Auto'],...CK.map(c=>[c,CUR[c]])],ST.dc,'dc'))}</div>
  <div class="card"><h3>${t('data')}</h3><div class="lbl">${t('dnote')}</div><button class="sec" data-a="bkp">${t('bkp')}</button>
  <label for="rs">${t('rst')}</label><textarea id="rs" rows="3" placeholder="${esc(t('rstPh'))}"></textarea><button class="sec${askR?' dng':''}" data-a="rstGo">${askR?t('rstSure'):t('rst')}</button></div></div>`;
}
let lastTab='';
function render(){
  document.documentElement.lang=ST.lang;
  const b=B(),[y,m]=ym.split('-').map(Number);
  let h='';
  if(tab==='set')h+=`<div class="ptitle">${t('set')}</div>`;
  else if(tab!=='home'&&tab!=='ana')h+=`<button class="bchip" style="--bc:${b.color}" data-a="tab" data-t="bal"><i></i><span>${b.ic} ${esc(bn(b))}</span><em>${CUR[b.cur]}</em></button><div class="mnav"><button class="ib" data-a="prev" aria-label="${t('prevP')}">‹</button><b>${new Date(y,m-1,1).toLocaleDateString(LOC[ST.lang],{month:'long',year:'numeric'})}</b><button class="ib" data-a="next" aria-label="${t('nextP')}">›</button></div>`;
  h+={bal:()=>tabBal(),home:()=>tabDash(),ana:()=>tabAna(),add:()=>tabAdd(b),tbl:()=>tabTbl(b),set:tabSet}[tab]();
  $('#app').innerHTML=h;
  $('#app').classList[['home','ana','bal','tbl','set'].includes(tab)?'add':'remove']('wide');
  const ap=$('#app');if(tab!==lastTab){ap.classList.remove('anim');void ap.offsetWidth;ap.classList.add('anim');lastTab=tab;setTimeout(()=>ap.classList.remove('anim'),1300)}
  if(document.querySelectorAll)document.querySelectorAll('#app [data-a]:not(button)').forEach(e=>{e.setAttribute('tabindex','0');e.setAttribute('role','button')});
  const nx={auto:'light',light:'dark',dark:'auto'}[ST.theme];
  $('#nav').innerHTML=`<div class="nbrand"><img src="icon-192.png" alt="" width="36" height="36"><b>R Бюджет</b></div>`+['home','bal','add','ana','set'].map(k=>`<button data-a="tab" data-t="${k}" class="${tab===k||(k==='bal'&&tab==='tbl')?'on':''}"${tab===k?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>${t(k==='bal'?'nb':k)}</button>`).join('')+`<div class="nfoot"><button class="bchip" style="--bc:${b.color}" data-a="tab" data-t="bal"><i></i><span>${b.ic} ${esc(bn(b))}</span><em>${CUR[b.cur]}</em></button><button class="tsw" data-a="theme" data-v="${nx}">${{auto:'🌓',light:'☀️',dark:'🌙'}[ST.theme]} ${t('theme')}: ${t({auto:'tA',light:'tL',dark:'tD'}[ST.theme])}</button></div>`;
}
function txSheet(x,b){
  const f=x.cur!==b.cur,d=x.date;
  let h=`<h3 style="font-size:20px">${esc(cn(x.cat))} · ${d.slice(8)}.${d.slice(5,7)}.${d.slice(0,4)}</h3><div class="bnum ${x.type==='in'?'in':'out'}">${x.type==='in'?'+':'−'}${fm(x.a,x.cur)}</div>`;
  if(x.note)h+=`<div class="lbl" style="margin-bottom:6px">${esc(x.note)}</div>`;
  if(f){
    const now=rnow(x.cur,b.cur),eqn=conv(x.a,now),df=eqn-x.eq;
    h+=`<div class="kv"><span>${t('rateThen')}</span><b>${x.ap?'≈ ':''}${fr(x.rate,b.cur)}</b></div><div class="kv"><span>${t('eqThen')}</span><b>${fm(x.eq,b.cur)}</b></div>
    <div class="kv"><span>${t('rateNow')}</span><b>${fr(now,b.cur)}</b></div><div class="kv"><span>${t('eqNow')}</span><b>${fm(eqn,b.cur)}</b></div>
    <div class="kv"><span>${t('diff')}</span><b>${df>0?'+':''}${fm(df,b.cur)}</b></div><div class="lbl" style="margin-top:8px">${x.ap?t('approx'):t({live:'liveSrc',er:'erSrc',nbu:'nbuSrc',man:'manSrc'}[x.rs]||'snapSrc')}</div>`;
  }
  return h+`<button class="main" data-a="txedit">${t('edit')}</button><button class="sec dng" data-a="txdel">${askb===x.id?t('sure'):t('del')}</button><button class="sec" data-a="close">${t('cancel')}</button>`;
}
function trSheet(gid){
  const L=D.tx.filter(z=>z.gid===gid),o=L.find(z=>z.type==='tout'),i=L.find(z=>z.type==='tin'),f=L.find(z=>z.cat==='fee'&&z.type==='out');
  if(!o||!i)return null;
  const fa=D.bals.find(z=>z.id===o.bid),ta=D.bals.find(z=>z.id===i.bid);if(!fa||!ta)return null;
  const d=o.date,kv=(k,v)=>`<div class="kv"><span>${k}</span><b>${v}</b></div>`;
  let h=`<h3 style="font-size:20px">${t('trf')} · ${d.slice(8)}.${d.slice(5,7)}.${d.slice(0,4)}</h3>`+kv(t('from'),esc(bn(fa)))+kv(t('to'),esc(bn(ta)))+kv(t('sentA'),fm(o.a,o.cur))+kv(t('recvA'),fm(i.a,i.cur));
  if(o.cur!==i.cur)h+=kv(t('rateTrS'),`1 ${CUR[o.cur]} = ${fr(o.trate||mn(i.a/o.a),i.cur)}`)+`<div class="lbl">${t({live:'liveSrc',er:'erSrc',nbu:'nbuSrc',man:'manSrc'}[o.trs]||'snapSrc')}</div>`;
  if(f)h+=kv(t('feeS'),fm(f.a,f.cur));
  if(o.note)h+=`<div class="lbl" style="margin-top:8px">${esc(o.note)}</div>`;
  return h+`<button class="main" data-a="tredit">${t('edit')}</button><button class="sec dng" data-a="trdel">${askb===gid?t('sure'):t('del')}</button><button class="sec" data-a="close">${t('cancel')}</button>`;
}
function saveTr(){
  grab();
  const fa=D.bals.find(z=>z.id===draft.from),ta=D.bals.find(z=>z.id===draft.to);
  if(!fa||!ta||fa.id===ta.id){toast(t('badTr'));return false}
  if(!editG&&(fa.ar||ta.ar)){toast(t('arNote'));return false}
  const sent=parseMoney(draft.amt,false),feeS=String(draft.fee||'').trim(),fee=feeS?parseMoney(feeS,false):0;
  if(!sent||sent<=0||!validDate(draft.date)||fee===null){toast(t('badAmt'));return false}
  const old=editG?D.tx.filter(z=>z.gid===editG):[],lo=old.find(z=>z.type==='tout'),li=old.find(z=>z.type==='tin'),lf=old.find(z=>z.cat==='fee'&&z.type==='out');
  let recv=sent,trate=1,trs='snap';
  if(fa.cur!==ta.cur){
    const rvS=String(draft.recv||'').trim(),rv=rvS?parseMoney(rvS,false):null,rr=parseRate(draft.rate);
    if(rvS&&!(rv>0)){toast(t('badAmt'));return false}
    if(Number.isNaN(rr)){toast(t('badRate'));return false}
    if(rv){recv=rv;trate=mn(rv/sent);trs='man'}
    else if(rr){
      const un=lo&&li&&lo.cur===fa.cur&&li.cur===ta.cur&&li.trate===rr&&lo.a===sent;
      trate=rr;trs=un?lo.trs:'man';recv=un?li.a:conv(sent,rr);
    }else{trate=rnow(fa.cur,ta.cur);recv=conv(sent,trate);trs=D.rt.src==='live'?(D.rt.by||'live'):'snap'}
    if(!(recv>0)){toast(t('badAmt'));return false}
  }
  const now=Date.now(),sig=['tr',editG||0,fa.id,ta.id,sent,recv,fee,draft.date,draft.note.trim()].join('|');
  if(sig===lastSig&&now-lastAt<2500)return false;
  lastSig=sig;lastAt=now;
  const gid=editG||uid(),note=draft.note.trim().slice(0,200);
  const base={gid,cat:'transfer',note,date:draft.date,rate:1,ap:false,rs:'snap',c:(lo&&lo.c)||now,e:now,trate,trs};
  const recs=[Object.assign({},base,{id:(lo&&lo.id)||uid(),bid:fa.id,type:'tout',a:sent,cur:fa.cur,eq:sent}),Object.assign({},base,{id:(li&&li.id)||uid(),bid:ta.id,type:'tin',a:recv,cur:ta.cur,eq:recv})];
  if(fee>0)recs.push({id:(lf&&lf.id)||uid(),gid,bid:fa.id,type:'out',a:fee,cur:fa.cur,cat:'fee',note,date:draft.date,rate:1,eq:fee,ap:false,rs:'snap',c:(lf&&lf.c)||now,e:now,trate:0,trs:'snap'});
  D.tx=D.tx.filter(z=>z.gid!==gid).concat(recs);
  saveD();ym=draft.date.slice(0,7);editG=null;draft=blank();tab='home';toast(t('trDone'));return true;
}
function renderModal(){
  if(!M){$('#modal').innerHTML='';return}
  let h;
  if(M.k==='tr'){h=trSheet(M.gid);if(!h){M=null;$('#modal').innerHTML='';return}}
  else if(M.k==='tx'){const x=D.tx.find(z=>z.id===M.id);if(!x){M=null;$('#modal').innerHTML='';return}h=txSheet(x,B())}
  else{
    const locked=M.id&&D.tx.some(z=>z.bid===M.id),del=M.id&&D.bals.length>1,cur0=M.id&&D.bals.find(z=>z.id===M.id),isAr=cur0&&cur0.ar;
    h=`<h3 style="font-size:20px">${M.id?t('edit'):t('bnew')}</h3>
    <label for="mn">${t('name')}</label><input id="mn" type="text" maxlength="30" placeholder="${esc(t('bph'))}" value="${esc(M.name)}">
    <label for="mt">${t('type')}</label><select id="mt">${TYPES.map(k=>`<option value="${k}"${k===M.ty?' selected':''}>${esc(t('ty_'+k))}</option>`).join('')}</select>
    <label for="mc">${t('bcur')}</label>${optC(M.cur,locked)}${locked?`<div class="lbl">${t('initNote')}</div>`:''}
    <label for="mi">${t('init')}</label><input id="mi" type="text" inputmode="decimal" value="${esc(M.init)}">${M.ty==='credit'?`<div class="lbl">${t('credHint')}</div>`:''}
    <label>${t('icon')}</label><div class="chips">${ICONS.map(i=>`<button class="chip${i===M.ic?' on':''}" data-a="mic" data-v="${i}">${i}</button>`).join('')}</div>
    <label>${t('color')}</label><div class="sw">${COL.map(c=>`<button style="--c:${c}" class="${c===M.color?'on':''}" data-a="mcol" data-v="${c}"></button>`).join('')}</div>
    <button class="main" data-a="msave">${M.id?t('save'):t('mk')}</button>
    ${M.id?`<button class="sec" data-a="march">${isAr?t('unarch'):t('archive')}</button>`:''}
    ${del?`<button class="sec dng" data-a="mdel">${askb===M.id?t('sure2'):t('del')}</button>`:''}
    <button class="sec" data-a="close">${t('cancel')}</button>`;
  }
  $('#modal').innerHTML=`<div class="ov"><div class="sheet" role="dialog" aria-modal="true">${h}</div></div>`;
}
function grab(){if(tab==='add'&&$('#amt')){if($('#rv'))draft.recv=$('#rv').value;if($('#fee'))draft.fee=$('#fee').value;draft.amt=$('#amt').value;draft.date=$('#dt').value;draft.note=$('#nt').value;if($('#rt'))draft.rate=$('#rt').value}}
function grabM(){if(M&&M.k==='bal'&&$('#mn')){M.name=$('#mn').value;M.cur=$('#mc').value;M.init=$('#mi').value;const tv=$('#mt')&&$('#mt').value;if(TYPES.includes(tv))M.ty=tv}}
const soft=()=>{grab();render()};
const closeM=()=>{M=null;askb=null;renderModal()};
/* ---- курси ---- */
function applyRates(n,by,pts){D.rates=Object.assign({},D.rates,n);D.rt={src:'live',by:by||'er',ts:new Date().toISOString(),pts:pts||null};rerr=0;saveD()}
async function upd(man){
  if(busy)return;
  if(typeof navigator!=='undefined'&&navigator.onLine===false){rerr=2;soft();if(man)toast(t('sOff'));return}
  busy=true;rerr=0;soft();
  const ok=n=>FOR.every(c=>Number.isFinite(n[c])&&n[c]>0);
  const fin=(g,by,pts)=>{busy=false;if(g){applyRates(g,by,pts);if(man)toast(t('okr'))}else{rerr=1;if(man)toast(t('sErr'))}soft()};
  try{
    const r=await fetch('https://open.er-api.com/v6/latest/UAH',{cache:'no-store'});const j=await r.json();
    const n={};FOR.forEach(c=>n[c]=1/j.rates[c]);if(!ok(n))throw 0;return fin(n,'er',j.time_last_update_unix?new Date(j.time_last_update_unix*1000).toISOString():null);
  }catch(e){}
  try{
    const r=await fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json',{cache:'no-store'});const j=await r.json();
    const n={};FOR.forEach(c=>{const x=j.find(z=>z.cc===c);n[c]=x?Number(x.rate):NaN});if(!ok(n))throw 0;let pts=null;const pd=(j.find(z=>z.cc==='USD')||{}).exchangedate;if(pd){const q=pd.split('.'),dt=new Date(q[2]+'-'+q[1]+'-'+q[0]+'T00:00:00Z');if(!isNaN(dt))pts=dt.toISOString()}return fin(n,'nbu',pts);
  }catch(e){}
  fin(null);
}
/* ---- події ---- */
document.addEventListener('click',e=>{
  if(e.target.classList&&e.target.classList.contains('ov')){closeM();return}
  const bt=e.target.closest('[data-a]');if(!bt)return;
  const a=bt.dataset.a,id=+bt.dataset.id,v=bt.dataset.v;
  if(a==='tab'){grab();if(bt.dataset.t!=='add'&&(editId||editG)){editId=null;editG=null;draft=blank()}tab=bt.dataset.t;askR=false}
  else if(a==='prev'||a==='next'){
    grab();let [y,m]=ym.split('-').map(Number);m+=a==='next'?1:-1;
    if(m<1){m=12;y--}if(m>12){m=1;y++}ym=y+'-'+p(m);
  }
  else if(a==='dmode'){
    const r0=range();dp.m=v;
    if(v==='custom'&&!(validDate(dp.from)&&validDate(dp.to))){dp.from=r0.from;dp.to=r0.to}
    if(v==='week')dp.wk=ym===tod().slice(0,7)?tod():ym+'-01';
    if(v==='year')dp.yr=+ym.slice(0,4);
    dcat='';ad='';
  }
  else if(a==='dnav'){
    const dr=+v;
    if(dp.m==='month'){let [y,m]=ym.split('-').map(Number);m+=dr;if(m<1){m=12;y--}if(m>12){m=1;y++}ym=y+'-'+p(m)}
    else if(dp.m==='week')dp.wk=addDays(dp.wk,7*dr);
    else if(dp.m==='year')dp.yr+=dr;
    dcat='';ad='';
  }
  else if(a==='dscope'){ds=(ds===id?0:id);dcat='';ad=''}
  else if(a==='adrill'){ad=ad===v?'':v}
  else if(a==='acur'){af=v||'';ad=''}
  else if(a==='asort'){const q=v.split(':'),z=ast[q[0]];if(z.c===q[1])z.d=-z.d;else{z.c=q[1];z.d=q[1]==='c'?1:-1}}
  else if(a==='dcat'){dcat=dcat===v?'':v}
  else if(a==='dcc'){ST.dc=v;saveS()}
  else if(a==='view'){D.view=v;saveD()}
  else if(a==='theme'){ST.theme=v;saveS();applyTheme()}
  else if(a==='lang'){ST.lang=v;saveS()}
  else if(a==='dc'){ST.dc=v;saveS()}
  else if(a==='pick'){D.act=id;saveD();toast(t('picked',bn(B())))}
  else if(a==='edit'){const x=D.bals.find(z=>z.id===id);if(!x)return;M={k:'bal',id,name:bn(x),cur:x.cur,color:x.color,init:(x.init/100).toFixed(2),ty:x.ty,ic:x.ic};askb=null;renderModal();return}
  else if(a==='new'){M={k:'bal',id:0,name:'',cur:lcur(),color:COL[D.bals.length%COL.length],init:'0',ty:'bank',ic:TIC.bank};askb=null;renderModal();return}
  else if(a==='mcol'){grabM();M.color=v;renderModal();return}
  else if(a==='mic'){grabM();M.ic=v;renderModal();return}
  else if(a==='hist'){D.act=id;saveD();tab='tbl'}
  else if(a==='march'){
    const x=D.bals.find(z=>z.id===M.id);if(!x)return;
    if(!x.ar&&D.bals.filter(z=>!z.ar).length<2){toast(t('lastAct'));return}
    x.ar=x.ar?0:1;if(x.ar&&D.act===x.id)D.act=D.bals.find(z=>!z.ar).id;
    saveD();closeM();toast(t(x.ar?'archivedT':'unarchedT'));
  }
  else if(a==='close'){closeM();return}
  else if(a==='msave'){
    grabM();const ini=parseMoney(M.init.trim()||'0',true);
    if(ini===null){toast(t('badAmt'));return}
    const nm=M.name.trim().slice(0,30)||(t('bnew')+' '+(D.bals.length+1));
    if(M.id){const x=D.bals.find(z=>z.id===M.id);if(x){if(nm!==bn(x)){x.name=nm;x.dn=0}if(!D.tx.some(z=>z.bid===x.id))x.cur=M.cur;x.color=M.color;x.init=ini;if(TYPES.includes(M.ty))x.ty=M.ty;x.ic=ICONS.includes(M.ic)?M.ic:TIC[x.ty]}}
    else{const nb={id:uid(),name:nm,cur:M.cur,color:M.color,init:ini,dn:0,ty:TYPES.includes(M.ty)?M.ty:'bank',ic:ICONS.includes(M.ic)?M.ic:TIC[TYPES.includes(M.ty)?M.ty:'bank'],ar:0};D.bals.push(nb);D.act=nb.id;D.cur=nb.cur}
    saveD();closeM();
  }
  else if(a==='mdel'){
    if(askb===M.id){
      const gone=new Set(D.tx.filter(z=>z.bid===M.id&&z.gid).map(z=>z.gid));
      D.tx.forEach(z=>{if(z.bid!==M.id&&z.gid&&gone.has(z.gid)){if(isTr(z)){z.type=z.type==='tin'?'in':'out';z.cat=z.type==='in'?'otherin':'other';z.trate=0}z.gid=0}});
      D.bals=D.bals.filter(z=>z.id!==M.id);D.tx=D.tx.filter(z=>z.bid!==M.id);if(D.act===M.id)D.act=D.bals[0].id;saveD();closeM()}
    else{askb=M.id;grabM();renderModal();return}
  }
  else if(a==='txd'){const x0=D.tx.find(z=>z.id===id);M=x0&&x0.gid?{k:'tr',gid:x0.gid}:{k:'tx',id};askb=null;renderModal();return}
  else if(a==='trdel'){
    if(askb===M.gid){D.tx=D.tx.filter(z=>z.gid!==M.gid);saveD();closeM();toast(t('deleted'))}
    else{askb=M.gid;renderModal();return}
  }
  else if(a==='tredit'){
    const L=D.tx.filter(z=>z.gid===M.gid),o=L.find(z=>z.type==='tout'),i=L.find(z=>z.type==='tin'),f=L.find(z=>z.cat==='fee'&&z.type==='out');
    if(!o||!i)return;
    editG=M.gid;editId=null;ft='tr';
    draft={amt:(o.a/100).toFixed(2),note:o.note,date:o.date,cat:'',cur:'',bid:0,from:o.bid,to:i.bid,recv:'',rate:o.cur!==i.cur&&o.trate?String(o.trate):'',fee:f?(f.a/100).toFixed(2):''};
    tab='add';closeM();
  }
  else if(a==='txdel'){
    if(askb===M.id){D.tx=D.tx.filter(z=>z.id!==M.id);saveD();closeM();toast(t('deleted'))}
    else{askb=M.id;renderModal();return}
  }
  else if(a==='txedit'){
    const x=D.tx.find(z=>z.id===M.id);if(!x)return;
    editId=x.id;ft=x.type;draft={amt:(x.a/100).toFixed(2),note:x.note,date:x.date,cat:x.cat,cur:x.cur,bid:x.bid,rate:x.cur!==(D.bals.find(z=>z.id===x.bid)||B()).cur?String(x.rate):''};tab='add';closeM();
  }
  else if(a==='cedit'){editId=null;editG=null;draft=blank();tab='home'}
  else if(a==='type'){grab();const was=ft;ft=v;draft.cat='';if(was==='tr'||v==='tr')draft.rate=''}
  else if(a==='pcat'){grab();draft.cat=v}
  else if(a==='pcur'){grab();draft.cur=v;draft.rate=''}
  else if(a==='pbid'){grab();draft.bid=id;draft.rate=''}
  else if(a==='tfrom'){grab();draft.from=id;if(draft.to===id)draft.to=(D.bals.find(z=>!z.ar&&z.id!==id)||{}).id;draft.recv='';draft.rate=''}
  else if(a==='tto'){grab();draft.to=id;if(draft.from===id)draft.from=(D.bals.find(z=>!z.ar&&z.id!==id)||{}).id;draft.recv='';draft.rate=''}
  else if(a==='upd'){upd(true);return}
  else if(a==='add'&&ft==='tr'){if(!saveTr())return}
  else if(a==='add'){
    grab();const am=parseMoney(draft.amt,false),b=B();
    if(!am||am<=0||!validDate(draft.date)){toast(t('badAmt'));$('#amt').focus();return}
    const ex=editId&&D.tx.find(z=>z.id===editId),tb=ex?(D.bals.find(z=>z.id===draft.bid)||b):b;
    if(!ex&&b.ar){toast(t('arNote'));return}
    if(ex&&tb.ar&&tb.id!==ex.bid){toast(t('arNote'));return}
    const mr=draft.cur!==tb.cur?parseRate(draft.rate):null;
    if(Number.isNaN(mr)){toast(t('badRate'));return}
    const sig=[editId||0,tb.id,ft,am,draft.cur,draft.cat,draft.date,draft.note.trim(),mr||''].join('|'),now=Date.now();
    if(sig===lastSig&&now-lastAt<2500)return;
    lastSig=sig;lastAt=now;
    let rate=1,eq=am,ap=false,rs=D.rt.src==='live'?(D.rt.by||'live'):'snap';
    if(draft.cur!==tb.cur){
      const same=ex&&ex.cur===draft.cur&&ex.bid===tb.id;
      if(mr!=null&&!(same&&Math.abs(mr-ex.rate)<1e-9)){rate=mn(mr);rs='man'}
      else if(same){rate=ex.rate;ap=ex.ap;rs=ex.rs}
      else if(ex&&ex.cur===draft.cur){const ob=D.bals.find(z=>z.id===ex.bid);rs=ex.rs;rate=ob?mn(ex.rate*R(ob.cur)/R(tb.cur)):rnow(draft.cur,tb.cur);ap=ex.ap||!ob||ob.cur!==tb.cur}
      else rate=rnow(draft.cur,tb.cur);
      eq=conv(am,rate);
    }
    if(ex){Object.assign(ex,{bid:tb.id,type:ft,a:am,cur:draft.cur,cat:draft.cat,note:draft.note.trim().slice(0,200),date:draft.date,rate,eq,ap,rs,e:now});D.act=tb.id}
    else D.tx.push({id:uid(),bid:b.id,type:ft,a:am,cur:draft.cur,cat:draft.cat,note:draft.note.trim().slice(0,200),date:draft.date,rate,eq,ap,rs,c:now,e:now});
    D.cur=draft.cur;saveD();
    ym=draft.date.slice(0,7);editId=null;draft=blank();tab='home';toast(t(ex?'saved':'added'));
  }
  else if(a==='bkp'){
    const txt=JSON.stringify({d:{v:VER,tx:D.tx,bals:D.bals,act:D.act,view:D.view},s:ST});$('#rs').value=txt;
    try{navigator.clipboard.writeText(txt).then(()=>toast(t('copied')),()=>{$('#rs').select()})}catch(err){$('#rs').select()}
    return;
  }
  else if(a==='rstGo'){
    if(!askR){askR=true;render();return}
    askR=false;
    try{
      const o2=JSON.parse($('#rs').value);
      if(!o2||!o2.d||!Array.isArray(o2.d.tx)||!Array.isArray(o2.d.bals))throw 0;
      try{localStorage.setItem(K+'-pre-restore',JSON.stringify(D))}catch(err){}
      const n=norm(o2.d);D.bals=n.bals;D.tx=n.tx;D.act=D.bals.some(z=>z.id===o2.d.act)?o2.d.act:D.bals[0].id;
      if(o2.s&&T[o2.s.lang])ST=Object.assign(ST,{lang:o2.s.lang});
      saveD();saveS();toast(n.drop?t('rdone')+' · '+t('dropped',n.drop):t('rdone'));
    }catch(err){toast(t('bad'));render();return}
  }
  render();renderModal();
  if(a==='adrill'){const el=$('#drill');if(el&&el.scrollIntoView)el.scrollIntoView({block:'nearest',behavior:'smooth'})}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&M){closeM();return}
  const el=e.target;
  if((e.key==='Enter'||e.key===' ')&&el&&el.getAttribute&&el.getAttribute('role')==='button'&&el.tagName!=='BUTTON'){e.preventDefault();el.click()}
});
document.addEventListener('pointermove',chartHit);
document.addEventListener('pointerdown',chartHit);
document.addEventListener('change',e=>{
  if(e.target.id==='df'||e.target.id==='dto'){if(validDate(e.target.value)){if(e.target.id==='df')dp.from=e.target.value;else dp.to=e.target.value;render()}return}
  if(e.target.id==='mt'&&M&&M.k==='bal'){const old=M.ty;grabM();if(M.ic===TIC[old])M.ic=TIC[M.ty];renderModal()}
});
window.addEventListener('online',()=>upd(false));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(D.rt.src!=='live'||Date.now()-new Date(D.rt.ts)>600000))upd(false)});
applyTheme();render();upd(false);
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});

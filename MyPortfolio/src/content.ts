export const languages = ['ru','kk','en'] as const
export type Language = typeof languages[number]
export const copy = {
 ru:{
  hacks:"Проекты с хакатонов",resume:"Резюме на hh.ru",loc:"LocLens AI проверяет казахскую и узбекскую локализацию Grand Mobile. Я разработал на Go парсер ARB, проверки, CLI и HTTP API. В итоговый файл попадают только правки, которые одобрил человек.",revent:"Прототип API на FastAPI для поиска подрядчиков на мероприятие. Запрос учитывает город, дату, категорию и бюджет. Пока API возвращает тестовый ответ.",
  pages:['Проекты','Стек','Обо мне','Контакты'],home:'Главная',next:'Далее',role:'Go-разработчик',city:'Алматы — Казахстан',ready:'сборка готова',email:'Почта',view:'Открыть на GitHub',lang:'Язык',name:'Абзал Сагындык',
  categories:['Маркетплейс аренды','Сравнение цен','Репозиторий на GitHub'],
  descriptions:['Я разработал серверную часть и систему аутентификации для площадки, где студенты могут арендовать технику на несколько дней.','Я создал API для сравнения предложений магазинов, просмотра истории цен и отправки уведомлений о снижении цены.',''],
  groups:['Бэкенд','База данных','API','Хранилище','Кеш','Аутентификация','Логирование','Инструменты'],
  hello:'Привет, я Абзал!',
  bio:['Я учусь на третьем курсе Международного университета информационных технологий в Алматы. Развиваюсь в двух направлениях — пишу бэкенд на Go и изучаю инженерию данных.','Основы программирования я освоил на курсе Java Developer в BITLAB Academy. Сейчас участвую в хакатонах и хожу на IT-мероприятия.','Чтобы тренировать алгоритмическое мышление, решаю задачи на LeetCode и Яндекс CodeRun.','Мне интересно, как команды в Казахстане и других странах СНГ используют Go в своих продуктах. Читаю технические статьи и смотрю доклады инженеров Ozon Tech, Avito Tech и Kolesa Group.']
 },
 kk:{
  hacks:"Хакатон жобалары",resume:"hh.ru сайтындағы түйіндемем",loc:"LocLens AI Grand Mobile ойынының қазақша және өзбекше аудармаларын тексереді. Go тілінде ARB файлдарын оқу мен жазуды, тексеру ережелерін, CLI және HTTP API әзірледім. Тек адам мақұлдаған түзетулер файлға енгізіледі.",revent:"Іс-шараға мердігер іздеуге арналған FastAPI прототипі. Сұрауда қала, күн, санат пен бюджет көрсетіледі. Әзірге API сынақ жауабын қайтарады.",
  pages:['Жобалар','Стек','Өзім туралы','Байланыс'],home:'Басты бет',next:'Келесі',role:'Go әзірлеуші',city:'Алматы — Қазақстан',ready:'жоба дайын',email:'Пошта',view:'GitHub-та ашу',lang:'Тіл',name:'Абзал Сағындық',
  categories:['Заттарды жалға беру платформасы','Бағаларды салыстыру','GitHub репозиторийі'],
  descriptions:['Студенттер техниканы бірнеше күнге жалға ала алатын платформаның серверлік бөлігін және пайдаланушыларды аутентификациялау жүйесін әзірледім.','Дүкендердің ұсыныстарын салыстыруға, бағаның өзгеру тарихын көруге және баға төмендегенде хабарлама жіберуге арналған API әзірледім.',''],
  groups:['Бэкенд','Дерекқор','API','Файл сақтау','Кэш','Аутентификация','Журнал жүргізу','Құралдар'],
  hello:'Сәлем, мен Абзалмын!',
  bio:['Алматыдағы Халықаралық ақпараттық технологиялар университетінің үшінші курсында оқимын. Go тілінде бэкенд әзірлеймін әрі деректер инженериясын үйреніп жүрмін.','Бағдарламалау негіздерін BITLAB Academy-дегі Java Developer курсында меңгердім. Қазір хакатондар мен IT іс-шараларға қатысамын.','Алгоритмдік ойлау қабілетімді дамыту үшін LeetCode пен Яндекс CodeRun платформаларында есептер шығарамын.','Қазақстан мен басқа да ТМД елдеріндегі компаниялардың Go тілін өз өнімдерінде қалай қолданатыны қызықтырады. Ozon Tech, Avito Tech және Kolesa Group инженерлерінің мақалаларын оқып, баяндамаларын көремін.']
 },
 en:{
  hacks:"Hackathon projects",resume:"Résumé on hh.ru",loc:"LocLens AI checks Kazakh and Uzbek translations for Grand Mobile. I built the ARB parser, validation rules, CLI and HTTP API in Go. Only edits approved by a reviewer reach the exported file.",revent:"A FastAPI prototype for finding event vendors by city, date, category and budget. The API currently returns a sample result.",
  pages:['Work','Stack','About','Contact'],home:'Home',next:'Next',role:'Go developer',city:'Almaty — Kazakhstan',ready:'ready to ship',email:'Email',view:'View on GitHub',lang:'Language',name:'Abzal Sagyndyk',
  categories:['Rental marketplace','Price comparison','GitHub repository'],
  descriptions:['I built the backend and authentication system for a marketplace where students can rent equipment by the day.','I built APIs for comparing store offers, tracking price history and alerting shoppers when prices drop.',''],
  groups:['Backend','Database','API','Storage','Cache','Authentication','Logging','Tools'],
  hello:'Hi, I’m Abzal!',
  bio:['I’m a third-year student at the International IT University in Almaty. I build backend services in Go and study data engineering.','I learned the fundamentals of programming in the Java Developer course at BITLAB Academy. I now take part in hackathons and attend tech events.','I practice algorithms by solving problems on LeetCode and Yandex CodeRun.','I’m curious about how companies in Kazakhstan and other CIS countries use Go in production. I read engineering articles and watch talks by teams at Ozon Tech, Avito Tech and Kolesa Group.']
 }
}

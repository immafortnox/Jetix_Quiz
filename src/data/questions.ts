import { EXTRA_QUESTIONS } from './questionsExtra';

export interface QuizQuestion {
  id: number;
  cat: string;
  cat_en: string;
  q: string;
  q_en: string;
  opts: [string, string, string, string];
  opts_en: [string, string, string, string];
  ans: number;
  fact: string;
  fact_en: string;
}

const BASE_QUESTIONS: QuizQuestion[] = [
  {
    "id": 1,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КАК ЗОВУТ ДУХА-САМУРАЯ, СТАВШЕГО ХРАНИТЕЛЕМ ЙО АСАКУРЫ?",
    "q_en": "WHAT IS THE NAME OF THE SAMURAI SPIRIT WHO BECAME YOH ASAKURA'S GUARDIAN?",
    "opts": [
      "КАОНАСИ",
      "АМИДАМАРУ",
      "КАСПЕР",
      "КОРОРО"
    ],
    "opts_en": [
      "KAONASHI",
      "AMIDAMARU",
      "CASPER",
      "KORORO"
    ],
    "ans": 1,
    "fact": "При жизни Амидамару был легендарным самураем XV века, который отказался предать друга Мосукэ и в одиночку сражался против армии своего господина, пока его меч не сломался.",
    "fact_en": "In life, Amidamaru was a legendary 15th-century samurai who refused to betray his friend Mosuke and fought his lord's army alone until his blade broke."
  },
  {
    "id": 2,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КАК НАЗЫВАЕТСЯ КАТАНА АМИДАМАРУ, ВЫКОВАННАЯ ЕГО ДРУГОМ МОСУКЭ?",
    "q_en": "WHAT IS THE NAME OF AMIDAMARU'S KATANA FORGED BY HIS FRIEND MOSUKE?",
    "opts": [
      "ХАРУСАМЕ",
      "КУСАНАГИ",
      "ЗАНГЕЦУ",
      "МУРАМАСА"
    ],
    "opts_en": [
      "HARUSAME",
      "KUSANAGI",
      "ZANGETSU",
      "MURAMASA"
    ],
    "ans": 0,
    "fact": "Название клинка переводится с японского как «Весенний дождь». Мосукэ переплавил для него единственный отцовский нож.",
    "fact_en": "The blade's name translates from Japanese as 'Spring Rain'. Mosuke melted down his father's only knife to forge it."
  },
  {
    "id": 3,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КАК В ТЕЛЕВИЗИОННОМ ДУБЛЯЖЕ JETIX ЗВАЛИ БРАТА-БЛИЗНЕЦА И ГЛАВНОГО АНТАГОНИСТА ЙО?",
    "q_en": "WHAT WAS YOH'S TWIN BROTHER AND MAIN ANTAGONIST CALLED IN THE JETIX DUB?",
    "opts": [
      "ЗИК АСАКУРА",
      "САЙ АСАКУРА",
      "КРИС АСАКУРА",
      "ДРЕЙК АСАКУРА"
    ],
    "opts_en": [
      "ZEKE ASAKURA",
      "SAI ASAKURA",
      "CHRIS ASAKURA",
      "DRAKE ASAKURA"
    ],
    "ans": 0,
    "fact": "В японском оригинале персонажа зовут Хао, но телевизионный дубляж Jetix делался на основе локализации 4Kids.",
    "fact_en": "In the original Japanese version his name is Hao, while the Western and Jetix dubs localized his name as Zeke."
  },
  {
    "id": 4,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КАКОЕ ИМЯ В ДУБЛЯЖЕ JETIX ПОЛУЧИЛ НЕВЫСОКИЙ ЛУЧШИЙ ДРУГ ЙО АСАКУРЫ В ОЧКАХ?",
    "q_en": "WHAT WAS THE NAME OF YOH ASAKURA'S SHORT, BESPECTACLED BEST FRIEND IN THE DUB?",
    "opts": [
      "МОРТИ",
      "МАНТА",
      "МАРТИ",
      "МОРИ"
    ],
    "opts_en": [
      "MORTY",
      "MANTA",
      "MARTY",
      "MORI"
    ],
    "ans": 0,
    "fact": "В оригинальной манге его зовут Манта Оямада, а его семья владеет крупнейшей промышленной корпорацией в Токио.",
    "fact_en": "In the original manga he is named Manta Oyamada, and his family owns one of the largest industrial corporations in Tokyo."
  },
  {
    "id": 5,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КАК ЗОВУТ ДУХА-ХРАНИТЕЛЯ ЛЕННИ (ТАО РЕНА)?",
    "q_en": "WHAT IS THE NAME OF LEN'S (TAO REN'S) GUARDIAN SPIRIT?",
    "opts": [
      "БАСОН",
      "ТОКАГЕРО",
      "ШАМАШ",
      "МИК"
    ],
    "opts_en": [
      "BASON",
      "TOKAGERO",
      "SHAMASH",
      "MIC"
    ],
    "ans": 0,
    "fact": "При жизни Басон был китайским военачальником эпохи династии Хань и сражался тяжелой алебардой Гуань Дао.",
    "fact_en": "In life, Bason was a Chinese military general during the Han dynasty who fought with a heavy Guan Dao polearm."
  },
  {
    "id": 6,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КАК НАЗЫВАЕТСЯ ЦИФРОВОЙ БРАСЛЕТ, КОТОРЫЙ ПЛЕМЯ ПАТЧ ВЫДАЕТ УЧАСТНИКАМ ТУРНИРА ШАМАНОВ?",
    "q_en": "WHAT IS THE DIGITAL WRIST DEVICE GIVEN BY THE PATCH TRIBE TO SHAMAN FIGHT CONTESTANTS?",
    "opts": [
      "ОРАКУЛ",
      "СКАУТЕР",
      "КОММУНИКАТОР",
      "НАВИГАТОР"
    ],
    "opts_en": [
      "ORACLE BELL",
      "SCOUTER",
      "COMMUNICATOR",
      "NAVIGATOR"
    ],
    "ans": 0,
    "fact": "Оракул рассылает расписание поединков и измеряет уровень духовной энергии шамана (фуреку).",
    "fact_en": "The Oracle Bell transmits match schedules and measures a shaman's Furyoku (spiritual energy level)."
  },
  {
    "id": 7,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КТО ЯВЛЯЕТСЯ НЕВЕСТОЙ И ТРЕНЕРОМ ЙО АСАКУРЫ?",
    "q_en": "WHO IS YOH ASAKURA'S FIANCEE AND STRICT TRAINER?",
    "opts": [
      "АННА КЕЯМА",
      "ДЖУН ТАО",
      "ТАМАРА",
      "ПИЛИКА"
    ],
    "opts_en": [
      "ANNA KYOYAMA",
      "JUN TAO",
      "TAMARA",
      "PILIKA"
    ],
    "ans": 0,
    "fact": "Анна является медиумом-итако, способным вызывать духов и подчинять их с помощью четок из 1080 бусин.",
    "fact_en": "Anna is an Itako medium capable of summoning spirits and binding them using her 1080 beads."
  },
  {
    "id": 8,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КАКОЙ ДУХ ПОМОГАЕТ СНОУБОРДИСТУ ТРЕЮ РЕЙСЕРУ (ХОРОХОРО) УПРАВЛЯТЬ ЛЬДОМ?",
    "q_en": "WHICH SPIRIT HELPS SNOWBOARDER TREY RACER (HOROHORO) CONTROL ICE?",
    "opts": [
      "КОРОРО",
      "МОРФИН",
      "ПОНЧИ",
      "КОНЧИ"
    ],
    "opts_en": [
      "KORORO",
      "MORPHINE",
      "PONCHI",
      "KONCHI"
    ],
    "ans": 0,
    "fact": "Короро принадлежит к народу крошечных духов коропоккуру (в дубляже их назвали минутянами), живущих под листьями белокопытника.",
    "fact_en": "Kororo belongs to the tiny Koropokkuru nature spirits (called Minutians in the dub) who live under butterbur leaves."
  },
  {
    "id": 9,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КАК ЗОВУТ ДУХА БЫВШЕГО РАЗБОЙНИКА, СТАВШЕГО ХРАНИТЕЛЕМ РИО ПО ПРОЗВИЩУ «ДЕРЕВЯННЫЙ МЕЧ»?",
    "q_en": "WHAT IS THE NAME OF THE BANDIT SPIRIT WHO BECAME WOODEN SWORD RIO'S GUARDIAN?",
    "opts": [
      "ТОКАГЕРО",
      "ОРОЧИ",
      "КАМАИТАЧИ",
      "ГЕККО"
    ],
    "opts_en": [
      "TOKAGERO",
      "OROCHI",
      "KAMAITACHI",
      "GEKKO"
    ],
    "ans": 0,
    "fact": "При жизни Токагеро был главой разбойников, убитым Амидамару, но после примирения стал верным хранителем Рио.",
    "fact_en": "In life, Tokagero was a bandit leader slain by Amidamaru, but after making peace he became Rio's loyal guardian spirit."
  },
  {
    "id": 10,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КЕМ БЫЛ ФАУСТ VIII, СРАЖАВШИЙСЯ С ПОМОЩЬЮ СКЕЛЕТА СВОЕЙ ПОГИБШЕЙ ЖЕНЫ ЭЛАЙЗЫ?",
    "q_en": "WHAT WAS THE PROFESSION OF FAUST VIII, WHO FOUGHT USING THE SKELETON OF HIS LATE WIFE ELIZA?",
    "opts": [
      "ВРАЧОМ-НЕКРОМАНТОМ",
      "МАСТЕРОМ-АЛХИМИКОМ",
      "СТАРЫМ АРХЕОЛОГОМ",
      "ТАЙНЫМ СКУЛЬПТОРОМ"
    ],
    "opts_en": [
      "A NECROMANCER DOCTOR",
      "A MASTER ALCHEMIST",
      "AN OLD ARCHAEOLOGIST",
      "A SECRET SCULPTOR"
    ],
    "ans": 0,
    "fact": "Потомок легендарного доктора Фауста вступил в Турнир Шаманов только ради того, чтобы вернуть к жизни свою супругу.",
    "fact_en": "A descendant of the legendary Doctor Faustus, he entered the Shaman Fight solely to resurrect his beloved wife."
  },
  {
    "id": 11,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КАК ЗОВУТ СУДЬЮ ПЛЕМЕНИ ПАТЧ, ПРИНИМАВШЕГО У ЙО ВСТУПИТЕЛЬНЫЙ ЭКЗАМЕН НА ТУРНИР?",
    "q_en": "WHICH PATCH TRIBE OFFICIAL TESTED YOH IN HIS QUALIFYING MATCH FOR THE SHAMAN FIGHT?",
    "opts": [
      "СИЛВА",
      "КАЛИМ",
      "ГОЛДВА",
      "ХРОМ"
    ],
    "opts_en": [
      "SILVA",
      "KALIM",
      "GOLDVA",
      "CHROME"
    ],
    "ans": 0,
    "fact": "Силва использует сразу пять духов-тотемов (орла, змею, бизона, койота и черепаху) и является дальним родственником рода Асакура.",
    "fact_en": "Silva wields five totem spirits simultaneously (eagle, snake, bison, coyote, and turtle) and is a distant relative of the Asakura clan."
  },
  {
    "id": 12,
    "cat": "Шаман Кинг",
    "cat_en": "Shaman King",
    "q": "КАКОЙ ПРЕДМЕТ ИСПОЛЬЗУЕТ ЛАЙСЕРГ ДИТЕЛ В КАЧЕСТВЕ ПРОВОДНИКА ДЛЯ СВОЕГО ДУХА ХЛОИ (МОРФИН)?",
    "q_en": "WHAT OBJECT DOES LYSERG DIETHEL USE AS A MEDIUM FOR HIS SPIRIT CHLOE (MORPHINE)?",
    "opts": [
      "КРИСТАЛЛИЧЕСКИЙ МАЯТНИК",
      "КАРМАННЫЕ ЧАСЫ",
      "СЕРЕБРЯНЫЙ КОМПАС",
      "КОЛЬЦО С РУБИНОМ"
    ],
    "opts_en": [
      "A CRYSTAL PENDULUM",
      "A POCKET WATCH",
      "A SILVER COMPASS",
      "A RUBY RING"
    ],
    "ans": 0,
    "fact": "С помощью биолокационного маятника и феи Хлои Лайсерг искал союзников и управлял траекторией атак.",
    "fact_en": "Using his dowsing pendulum and the poppy fairy spirit Chloe, Lyserg tracked allies and guided wire-thin attacks."
  },
  {
    "id": 13,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КАКОЙ ХВОСТАТЫЙ ЗВЕРЬ ЗАПЕЧАТАН ВНУТРИ НАРУТО УЗУМАКИ?",
    "q_en": "WHICH TAILED BEAST IS SEALED INSIDE NARUTO UZUMAKI?",
    "opts": [
      "ДЕВЯТИХВОСТЫЙ ЛИС",
      "ОДНОХВОСТЫЙ ЕНОТ",
      "ВОСЬМИХВОСТЫЙ БЫК",
      "ДВУХВОСТАЯ КОШКА"
    ],
    "opts_en": [
      "NINE-TAILED FOX",
      "ONE-TAILED TANUKI",
      "EIGHT-TAILED OX",
      "TWO-TAILED CAT"
    ],
    "ans": 0,
    "fact": "Четвертый Хокаге Минато Намикадзе ценой своей жизни запечатал Девятихвостого Лиса (Кураму) в новорожденном сыне.",
    "fact_en": "The Fourth Hokage, Minato Namikaze, sacrificed his life to seal the Nine-Tailed Fox (Kurama) inside his newborn son."
  },
  {
    "id": 14,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КАК НАЗЫВАЕТСЯ ДЕРЕВНЯ, СИМВОЛ КОТОРОЙ ИЗОБРАЖЕН НА ПРОТЕКТОРЕ НАРУТО?",
    "q_en": "WHAT IS THE NAME OF NARUTO'S HOME VILLAGE REPRESENTED ON HIS HEADBAND?",
    "opts": [
      "ДЕРЕВНЯ СКРЫТОГО ЛИСТА",
      "ДЕРЕВНЯ СКРЫТОГО ПЕСКА",
      "ДЕРЕВНЯ СКРЫТОГО ТУМАНА",
      "ДЕРЕВНЯ СКРЫТОГО ОБЛАКА"
    ],
    "opts_en": [
      "HIDDEN LEAF VILLAGE",
      "HIDDEN SAND VILLAGE",
      "HIDDEN MIST VILLAGE",
      "HIDDEN CLOUD VILLAGE"
    ],
    "ans": 0,
    "fact": "Конохагакуре (Скрытый Лист) расположена в Стране Огня и возглавляется Хокаге.",
    "fact_en": "Konohagakure (the Village Hidden in the Leaves) is located in the Land of Fire and led by the Hokage."
  },
  {
    "id": 15,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КТО БЫЛ НАСТАВНИКОМ КОМАНДЫ №7, В КОТОРУЮ ВХОДИЛИ НАРУТО, САСКЕ И САКУРА?",
    "q_en": "WHO WAS THE JONIN LEADER OF TEAM 7 CONSISTING OF NARUTO, SASUKE, AND SAKURA?",
    "opts": [
      "КАКАШИ ХАТАКЕ",
      "МАЙТО ГАЙ",
      "ИРУКА УМИНО",
      "АСУМА САРУТОБИ"
    ],
    "opts_en": [
      "KAKASHI HATAKE",
      "MIGHT GUY",
      "IRUKA UMINO",
      "ASUMA SARUTOBI"
    ],
    "ans": 0,
    "fact": "Благодаря пересаженному Шарингану Какаши получил прозвище «Копирующий ниндзя», скопировав свыше тысячи техник.",
    "fact_en": "Thanks to his transplanted Sharingan, Kakashi became known as the Copy Ninja after copying over a thousand techniques."
  },
  {
    "id": 16,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КАКОЙ ТЕХНИКЕ КОНЦЕНТРАЦИИ ВРАЩАЮЩЕЙСЯ ЧАКРЫ ДЖИРАЙЯ ОБУЧИЛ НАРУТО?",
    "q_en": "WHICH SPINNING SPHERE CHAKRA TECHNIQUE DID JIRAIYA TEACH NARUTO?",
    "opts": [
      "РАСЕНГАН",
      "ЧИДОРИ",
      "РАЙКИРИ",
      "АМАТЕРАСУ"
    ],
    "opts_en": [
      "RASENGAN",
      "CHIDORI",
      "RAIKIRI",
      "AMATERASU"
    ],
    "ans": 0,
    "fact": "Технику создал Четвертый Хокаге, потратив три года на совершенствование сферической формы вращения чакры.",
    "fact_en": "The technique was invented by the Fourth Hokage, who spent three years perfecting its pure shape manipulation."
  },
  {
    "id": 17,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КАКОЕ БЛЮДО ЧАЩЕ ВСЕГО ЗАКАЗЫВАЕТ НАРУТО В КАФЕ «ИЧИРАКУ»?",
    "q_en": "WHAT IS NARUTO'S FAVORITE DISH AT THE ICHIRAKU NOODLE SHOP?",
    "opts": [
      "МИСО-РАМЕН",
      "РОЛЛЫ С УГРЕМ",
      "РИСОВЫЕ ОНИГИРИ",
      "ЖАРЕНАЯ ЛАПША"
    ],
    "opts_en": [
      "MISO RAMEN",
      "EEL SUSHI ROLLS",
      "RICE ONIGIRI",
      "FRIED NOODLES"
    ],
    "ans": 0,
    "fact": "Владелец кафе «Ичираку» старик Теучи был одним из немногих взрослых в Конохе, кто с детства относился к Наруто без предрассудков.",
    "fact_en": "Ichiraku's owner Teuchi was one of the few adults in Konoha who treated young Naruto with warmth and kindness."
  },
  {
    "id": 18,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "ЧТО ГААРА ИЗ ДЕРЕВНИ СКРЫТОГО ПЕСКА ПОСТОЯННО НОСИТ ЗА СПИНОЙ?",
    "q_en": "WHAT DOES GAARA OF THE HIDDEN SAND ALWAYS CARRY ON HIS BACK?",
    "opts": [
      "СОСУД В ФОРМЕ ТЫКВЫ С ПЕСКОМ",
      "ГИГАНТСКИЙ БОЕВОЙ ВЕЕР",
      "МАРИОНЕТКУ «ВОРОН»",
      "СВИТОК ПРИЗЫВА"
    ],
    "opts_en": [
      "A GIANT CALABASH GOURD OF SAND",
      "A GIANT IRON WAR FAN",
      "THE CROW PUPPET",
      "A SUMMONING SCROLL"
    ],
    "ans": 0,
    "fact": "Песок в сосуде Гаары пропитан его чакрой и автоматически защищает хозяина независимо от его воли.",
    "fact_en": "The sand inside Gaara's gourd is infused with his chakra and automatically shields him from harm."
  },
  {
    "id": 19,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КАК НАЗЫВАЕТСЯ НАСЛЕДСТВЕННАЯ ТЕХНИКА ГЛАЗ (ДОДЗЮЦУ) КЛАНА УЧИХА?",
    "q_en": "WHAT IS THE SIGNATURE EYE TECHNIQUE (DOJUTSU) OF THE UCHIHA CLAN?",
    "opts": [
      "ШАРИНГАН",
      "БЬЯКУГАН",
      "РИННЕГАН",
      "ТЕНСЕЙГАН"
    ],
    "opts_en": [
      "SHARINGAN",
      "BYAKUGAN",
      "RINNEGAN",
      "TENSEIGAN"
    ],
    "ans": 0,
    "fact": "Шаринган пробуждается в результате сильного эмоционального потрясения и позволяет видеть потоки чакры и предугадывать движения.",
    "fact_en": "Awakened through intense emotional trauma, the Sharingan lets its user perceive chakra flow and predict opponent movements."
  },
  {
    "id": 20,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "ЧТО РОК ЛИ СНЯЛ С НОГ ВО ВРЕМЯ БОЯ С ГААРОЙ НА ЭКЗАМЕНЕ ЧУНИНОВ?",
    "q_en": "WHAT DID ROCK LEE REMOVE FROM HIS LEGS DURING HIS CHUNIN EXAM MATCH AGAINST GAARA?",
    "opts": [
      "УТЯЖЕЛИТЕЛИ ДЛЯ НОГ",
      "СТАЛЬНЫЕ НАКОЛЕННИКИ",
      "ЭЛАСТИЧНЫЕ БИНТЫ",
      "ПЕЧАТИ СДЕРЖИВАНИЯ ЧАКРЫ"
    ],
    "opts_en": [
      "TRAINING ANKLE WEIGHTS",
      "STEEL KNEE GUARDS",
      "COMPRESSION BANDAGES",
      "CHAKRA SUPPRESSION SEALS"
    ],
    "ans": 0,
    "fact": "Когда сброшенные Роком Ли грузы пробили каменный пол арены, этот эпизод стал одним из самых знаменитых в первом сезоне.",
    "fact_en": "When Rock Lee's dropped weights shattered the stone arena floor, it became one of the most iconic moments of the series."
  },
  {
    "id": 21,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КАК ЗОВУТ СТАРШЕГО БРАТА САСКЕ, УНИЧТОЖИВШЕГО КЛАН УЧИХА?",
    "q_en": "WHAT IS THE NAME OF SASUKE'S OLDER BROTHER WHO WIPED OUT THE UCHIHA CLAN?",
    "opts": [
      "ИТАЧИ УЧИХА",
      "ШИСУИ УЧИХА",
      "ОБИТО УЧИХА",
      "МАДАРА УЧИХА"
    ],
    "opts_en": [
      "ITACHI UCHIHA",
      "SHISUI UCHIHA",
      "OBITO UCHIHA",
      "MADARA UCHIHA"
    ],
    "ans": 0,
    "fact": "Итачи вступил в АНБУ в 11 лет, а после трагедии клана покинул Коноху и присоединился к организации «Акацуки».",
    "fact_en": "Itachi joined the ANBU Black Ops at age 11 and later left Konoha to join the Akatsuki organization."
  },
  {
    "id": 22,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КАКОЙ МЕЧНИК СКРЫТОГО ТУМАНА СТАЛ ПЕРВЫМ СЕРЬЕЗНЫМ ПРОТИВНИКОМ КОМАНДЫ №7 В СТРАНЕ ВОЛН?",
    "q_en": "WHICH ROGUE SWORDSMAN OF THE MIST WAS TEAM 7'S FIRST MAJOR FOE IN THE LAND OF WAVES?",
    "opts": [
      "ЗАБУЗА МОМОЧИ",
      "КИСАМЕ ХОШИГАКИ",
      "СУЙГЕЦУ ХОЗУКИ",
      "РАЙГА КУРОСУКИ"
    ],
    "opts_en": [
      "ZABUZA MOMOCHI",
      "KISAME HOSHIGAKI",
      "SUIGETSU HOZUKI",
      "RAIGA KUROSUKI"
    ],
    "ans": 0,
    "fact": "Забуза владел гигантским мечом Обезглавливателем, который восстанавливал свое лезвие за счет железа из крови врагов.",
    "fact_en": "Zabuza wielded the Executioner's Blade, a giant sword capable of regenerating its edge using iron absorbed from blood."
  },
  {
    "id": 23,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КТО ИЗ «ЛЕГЕНДАРНЫХ САННИНОВ» ЗАНЯЛ ПОСТ ПЯТОГО ХОКАГЕ?",
    "q_en": "WHICH OF THE THREE LEGENDARY SANNIN BECAME THE FIFTH HOKAGE?",
    "opts": [
      "ЦУНАДЕ",
      "ДЖИРАЙЯ",
      "ОРОЧИМАРУ",
      "ДАНЗО"
    ],
    "opts_en": [
      "TSUNADE",
      "JIRAIYA",
      "OROCHIMARU",
      "DANZO"
    ],
    "ans": 0,
    "fact": "Внучка Первого Хокаге Цунаде прославилась как лучший ниндзя-медик в мире и обладательница колоссальной физической силы.",
    "fact_en": "Granddaughter of the First Hokage, Tsunade is renowned as the world's greatest medical ninja and possesses monster strength."
  },
  {
    "id": 24,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КАКАЯ ОСОБЕННОСТЬ ОТЛИЧАЛА РОКА ЛИ ОТ БОЛЬШИНСТВА ШИНОБИ?",
    "q_en": "WHAT SET ROCK LEE APART FROM ALMOST EVERY OTHER NINJA?",
    "opts": [
      "НЕ ВЛАДЕЛ НИНДЗЮЦУ И ГЕНДЗЮЦУ",
      "НЕ МОГ БЕГАТЬ ПО ВОДЕ И ДЕРЕВЬЯМ",
      "СРАЖАЛСЯ ТОЛЬКО В ТЕМНОТЕ",
      "НЕ ПОЛЬЗОВАЛСЯ КУНАЯМИ И СЮРИКЕНАМИ"
    ],
    "opts_en": [
      "COULD NOT USE NINJUTSU OR GENJUTSU",
      "COULD NOT RUN ON WATER OR TREES",
      "COULD ONLY FIGHT IN THE DARK",
      "NEVER USED KUNAI OR SHURIKEN"
    ],
    "ans": 0,
    "fact": "Ли компенсировал неспособность к ниндзюцу изнурительными тренировками тайдзюцу (рукопашного боя) под руководством Майто Гая.",
    "fact_en": "Lee compensated for his inability to mold ninjutsu through relentless taijutsu (hand-to-hand combat) training under Might Guy."
  },
  {
    "id": 25,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КАКУЮ ЗАПРЕТНУЮ ТЕХНИКУ НАРУТО ВЫУЧИЛ ПО УКРАДЕННОМУ СВИТКУ В ПЕРВОЙ СЕРИИ?",
    "q_en": "WHICH FORBIDDEN TECHNIQUE DID NARUTO LEARN FROM THE STOLEN SCROLL IN EPISODE 1?",
    "opts": [
      "ТЕНЕВОЕ КЛОНИРОВАНИЕ",
      "ТЕХНИКА ПОДМЕНЫ",
      "ПРИЗЫВ ГИГАНТСКОЙ ЖАБЫ",
      "ТЕХНИКА МЕРЦАНИЯ"
    ],
    "opts_en": [
      "SHADOW CLONE JUTSU",
      "SUBSTITUTION JUTSU",
      "GIANT TOAD SUMMON",
      "BODY FLICKER JUTSU"
    ],
    "ans": 0,
    "fact": "В отличие от обычных иллюзорных клонов, теневые клоны обладают физическим телом и делят чакру пользователя поровну.",
    "fact_en": "Unlike regular illusory clones, shadow clones are physically real and divide the user's chakra evenly among them."
  },
  {
    "id": 26,
    "cat": "Наруто",
    "cat_en": "Naruto",
    "q": "КТО ПОСТАВИЛ САСКЕ ПРОКЛЯТУЮ ПЕЧАТЬ В ЛЕСУ СМЕРТИ ВО ВРЕМЯ ЭКЗАМЕНА НА ЧУНИНА?",
    "q_en": "WHO BRANDED SASUKE WITH THE CURSE MARK IN THE FOREST OF DEATH?",
    "opts": [
      "ОРОЧИМАРУ",
      "КАБУТО ЯКУШИ",
      "ГААРА",
      "ИТАЧИ УЧИХА"
    ],
    "opts_en": [
      "OROCHIMARU",
      "KABUTO YAKUSHI",
      "GAARA",
      "ITACHI UCHIHA"
    ],
    "ans": 0,
    "fact": "Орочимару охотился за телом представителя клана Учиха, чтобы завладеть силой Шарингана.",
    "fact_en": "Orochimaru sought to make Sasuke his next vessel in order to obtain the Uchiha clan's Sharingan."
  },
  {
    "id": 27,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "КАК ЗОВУТ ГЛАВНОГО ГЕРОЯ МУЛЬТСЕРИАЛА «ЧТО С ЭНДИ?», СЧИТАЮЩЕГО СЕБЯ ВЕЛИЧАЙШИМ ШУТНИКОМ В МИРЕ?",
    "q_en": "WHAT IS THE FULL NAME OF THE PROTAGONIST OF 'WHAT'S WITH ANDY?'?",
    "opts": [
      "ЭНДИ ЛАРКИН",
      "ЭНДИ АНДЕРСОН",
      "ЭНДИ ПИКЕТТ",
      "ЭНДИ БЕННЕТТ"
    ],
    "opts_en": [
      "ANDY LARKIN",
      "ANDY ANDERSON",
      "ANDY PICKETT",
      "ANDY BENNETT"
    ],
    "ans": 0,
    "fact": "Мультсериал снят по мотивам книги рассказов австралийского писателя Энди Гриффитса, а само действие перенесли в Канаду.",
    "fact_en": "The animated series was inspired by the 'Just!' book series written by Australian author Andy Griffiths."
  },
  {
    "id": 28,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "КАК НАЗЫВАЕТСЯ ВЫМЫШЛЕННЫЙ ГОРОДОК, В КОТОРОМ ЖИВЕТ ЭНДИ ЛАРКИН?",
    "q_en": "WHAT IS THE NAME OF THE FICTIONAL TOWN WHERE ANDY LARKIN LIVES?",
    "opts": [
      "ИСТ-ГЕКЛ",
      "СИДАР-НОЛЛ",
      "МИЗЕРИВИЛЛЬ",
      "ХИЗЕРФИЛД"
    ],
    "opts_en": [
      "EAST GACKLE",
      "CEDAR KNOLL",
      "MISERYVILLE",
      "HEATHERFIELD"
    ],
    "ans": 0,
    "fact": "Экономика вымышленного Ист-Гекла держится на местной бумажной фабрике, где работает отец Энди по имени Эл Ларкин.",
    "fact_en": "The fictional town of East Gackle revolves around its local paper mill, where Andy's father Al Larkin works."
  },
  {
    "id": 29,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "КАК ЗОВУТ ЛУЧШЕГО ДРУГА И БЕССМЕННОГО НАПАРНИКА ЭНДИ ВО ВСЕХ РОЗЫГРЫШАХ?",
    "q_en": "WHO IS ANDY'S BEST FRIEND AND LOYAL SIDEKICK IN ALL HIS PRANKS?",
    "opts": [
      "ДЭННИ ПИКЕТТ",
      "МАЙКЛ ГРЮНВАЛЬД",
      "ДЕННИС ЧАН",
      "АРТУР ВАНДЕРВОЛЛ"
    ],
    "opts_en": [
      "DANNY PICKETT",
      "MICHAEL GRUNEWALD",
      "DENNIS CHAN",
      "ARTHUR VANDERWALL"
    ],
    "ans": 0,
    "fact": "Дэнни отвечает за подготовку реквизита и техническую часть всех масштабных пранков Энди.",
    "fact_en": "Danny handles the technical setup, props, and logistics behind Andy's elaborate town-wide pranks."
  },
  {
    "id": 30,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "КАК ЗОВУТ СТАРШУЮ СЕСТРУ ЭНДИ, КОТОРАЯ ВОЗГЛАВЛЯЕТ ГРУППУ ПОДДЕРЖКИ В ШКОЛЕ?",
    "q_en": "WHAT IS THE NAME OF ANDY'S BOSSY OLDER SISTER?",
    "opts": [
      "ДЖЕН ЛАРКИН",
      "ЛОРИ МАКНИ",
      "ТЕРИ",
      "ХЕЛЕН"
    ],
    "opts_en": [
      "JEN LARKIN",
      "LORI MACKNEY",
      "TERI",
      "HELEN"
    ],
    "ans": 0,
    "fact": "Джен постоянно сдает брата родителям и директору, за что становится главной жертвой его домашних приколов.",
    "fact_en": "Head cheerleader Jen constantly snitches on Andy, making her the number one target for his household pranks."
  },
  {
    "id": 31,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "В КАКУЮ ДЕВУШКУ ИЗ ШКОЛЬНОЙ ГАЗЕТЫ ВЛЮБЛЕН ЭНДИ ЛАРКИН?",
    "q_en": "WHICH GIRL FROM THE SCHOOL NEWSPAPER DOES ANDY HAVE A HUGE CRUSH ON?",
    "opts": [
      "ЛОРИ МАКНИ",
      "ПОЛЛИ МАКШЕЙН",
      "ПЕННИ ГРАНТ",
      "КЛОВЕР"
    ],
    "opts_en": [
      "LORI MACKNEY",
      "POLLY MCSHANE",
      "PENNY GRANT",
      "CLOVER"
    ],
    "ans": 0,
    "fact": "Лори была единственным человеком в школе, ради которого Энди соглашался отложить очередной розыгрыш.",
    "fact_en": "Lori Mackney is the only person in East Gackle for whom Andy is willing to pause a prank."
  },
  {
    "id": 32,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "КАК ЗОВУТ ДВУХ ШКОЛЬНЫХ ХУЛИГАНОВ, КОТОРЫЕ ВЕЧНО ПЫТАЮТСЯ ПОБИТЬ ЭНДИ, НО ПОПАДАЮТСЯ В ЕГО ЛОВУШКИ?",
    "q_en": "WHAT ARE THE NAMES OF THE TWO SCHOOL BULLIES WHOM ANDY CONSTANTLY OUTSMARTS?",
    "opts": [
      "ЛИК И ЛИЧ",
      "БИФ И ЧАК",
      "ГЛЕН И КРЕЙГ",
      "МАРК И ТОД"
    ],
    "opts_en": [
      "LIK AND LEECH",
      "BIFF AND CHUCK",
      "GLEN AND CRAIG",
      "MARK AND TODD"
    ],
    "ans": 0,
    "fact": "Дуэт вышибал Лик и Лич регулярно оказывается запертым в подсобке или облитым краской прямо на глазах у директора.",
    "fact_en": "The dim-witted duo Lik and Leech regularly end up taking the blame for Andy's traps right in front of the principal."
  },
  {
    "id": 33,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "КТО ЯВЛЯЕТСЯ САМЫМ ПОПУЛЯРНЫМ СПОРТСМЕНОМ ШКОЛЫ, В КОТОРОГО ВЛЮБЛЕНА ДЖЕН ЛАРКИН?",
    "q_en": "WHO IS THE ARROGANT STAR JOCK OF EAST GACKLE HIGH THAT JEN HAS A CRUSH ON?",
    "opts": [
      "КРЕЙГ БЕННЕТТ",
      "ДЖЕРВИС КОЛТРЕЙН",
      "МАРТИН БОНВИК",
      "ФРЕДДИ ФЕЙ"
    ],
    "opts_en": [
      "CRAIG BENNETT",
      "JERVIS COLTRANE",
      "MARTIN BONWICK",
      "FREDDIE FAY"
    ],
    "ans": 0,
    "fact": "Самовлюбленный футболист Крейг Беннетт любуется собой в каждом зеркале и редко замечает знаки внимания Джен.",
    "fact_en": "Self-absorbed athlete Craig Bennett admires himself in every mirror and barely notices Jen's attempts to impress him."
  },
  {
    "id": 34,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "КАК ЗОВУТ ГЛАВНОГО СОПЕРНИКА ЭНДИ В БОРЬБЕ ЗА ВНИМАНИЕ ЛОРИ МАКНИ?",
    "q_en": "WHO IS ANDY'S SNOOTY RIVAL FOR LORI MACKNEY'S AFFECTION?",
    "opts": [
      "ДЖЕРВИС КОЛТРЕЙН",
      "АРТУР ВАНДЕРВОЛЛ",
      "ВИКТОР",
      "САЙМОН"
    ],
    "opts_en": [
      "JERVIS COLTRANE",
      "ARTHUR VANDERWALL",
      "VICTOR",
      "SIMON"
    ],
    "ans": 0,
    "fact": "Подлиза Джервис с легким французским акцентом постоянно пытается выставить Энди неудачником перед Лори и учителями.",
    "fact_en": "Overachiever Jervis Coltrane constantly tries to upstage Andy in front of Lori and the school faculty."
  },
  {
    "id": 35,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "КТО ВОЗГЛАВЛЯЕТ СРЕДНЮЮ ШКОЛУ ИСТ-ГЕКЛА И ДЕРЖИТ ЭНДИ НА ОСОБОМ СЧЕТУ?",
    "q_en": "WHO IS THE HOT-TEMPERED PRINCIPAL OF EAST GACKLE HIGH SCHOOL?",
    "opts": [
      "ДИРЕКТОР ДЕРОЗА",
      "ДИРЕКТОР БЕССЕР",
      "МИСТЕР ХАТЧИНС",
      "МЭР РОТ"
    ],
    "opts_en": [
      "PRINCIPAL DEROSA",
      "PRINCIPAL BESSER",
      "MR. HUTCHINS",
      "MAYOR ROTH"
    ],
    "ans": 0,
    "fact": "Директор ДеРоза знает, что за любым ЧП в школе стоит Ларкин, но Энди почти всегда удается скрыть прямые улики.",
    "fact_en": "Principal DeRosa knows Larkin is behind every school disaster, though Andy usually covers his tracks just in time."
  },
  {
    "id": 36,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "КАК ЗОВУТ ДОСТАВЩИКА ПИЦЦЫ В СОЛНЦЕЗАЩИТНЫХ ОЧКАХ, КОТОРЫЙ СНАБЖАЕТ ЭНДИ И ДЭННИ РЕКВИЗИТОМ ДЛЯ РОЗЫГРЫШЕЙ?",
    "q_en": "WHAT IS THE NAME OF THE PIZZA DELIVERY GUY IN SUNGLASSES WHO HELPS ANDY AND DANNY WITH PRANK PROPS?",
    "opts": [
      "МАШ (МУШ)",
      "РОЙ",
      "КЛАЙД",
      "СТЭН"
    ],
    "opts_en": [
      "MUSH",
      "ROY",
      "CLYDE",
      "STAN"
    ],
    "ans": 0,
    "fact": "Невозмутимый доставщик пиццы Маш считает Энди своим учеником и всегда выручает друзей советом или транспортом.",
    "fact_en": "Laid-back pizza delivery guy Mush treats Andy as his protege and frequently helps the boys transport prank props."
  },
  {
    "id": 37,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "ЧТО ВЗРОСЛЫЕ ЖИТЕЛИ ИСТ-ГЕКЛА И ОТЕЦ ЭНДИ ОСОБЕННО БЕРЕГУТ НА СВОИХ ЛУЖАЙКАХ?",
    "q_en": "WHAT LAWN ORNAMENTS ARE OBSESSIVELY TREASURED BY THE ADULTS OF EAST GACKLE?",
    "opts": [
      "САДОВЫХ ГНОМОВ",
      "НАДУВНЫЕ БАССЕЙНЫ",
      "ЯБЛОНЕВЫЕ ДЕРЕВЬЯ",
      "ФЛЮГЕРЫ"
    ],
    "opts_en": [
      "GARDEN GNOMES",
      "INFLATABLE POOLS",
      "APPLE TREES",
      "WEATHERVANES"
    ],
    "ans": 0,
    "fact": "Садовые гномы в Ист-Гекле считаются предметом гордости местных жителей и любимым реквизитом для шуток Энди.",
    "fact_en": "Garden gnomes are a point of pride for East Gackle homeowners and a favorite prop in Andy's pranks."
  },
  {
    "id": 38,
    "cat": "Что с Энди?",
    "cat_en": "What's with Andy?",
    "q": "К КАКОМУ РОДСТВЕННИКУ НА ФЕРМУ РОДИТЕЛИ ПОСТОЯННО ГРОЗИЛИСЬ ОТПРАВИТЬ ЭНДИ ЗА ЕГО ПРОДЕЛКИ?",
    "q_en": "TO WHICH RELATIVE'S FARM DID ANDY'S PARENTS CONSTANTLY THREATEN TO SEND HIM AS PUNISHMENT?",
    "opts": [
      "К КУЗЕНУ ЭЛВУДУ",
      "К ДЯДЕ ВЕРНОНУ",
      "К ДЕДУШКЕ НОРМАНУ",
      "К ТЕТУШКЕ МАРДЖ"
    ],
    "opts_en": [
      "COUSIN ELWOOD",
      "UNCLE VERNON",
      "GRANDPA NORMAN",
      "AUNT MARGE"
    ],
    "ans": 0,
    "fact": "Ссылка на скучную ферму к кузену Элвуду была главным страхом Энди, тогда как дедушка Норман сам обожал розыгрыши.",
    "fact_en": "Being sent to Cousin Elwood's farm was Andy's worst nightmare, whereas Grandpa Norman loved pulling pranks himself."
  },
  {
    "id": 39,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "КЕМ ПО ПРОФЕССИИ БЫЛ СОЗДАТЕЛЬ И РАССКАЗЧИК МУЛЬТСЕРИАЛА «ЖИЗНЬ С ЛУИ»?",
    "q_en": "WHAT WAS THE PROFESSION OF THE CREATOR AND NARRATOR OF LIFE WITH LOUIE?",
    "opts": [
      "СТЕНДАП-КОМИКОМ",
      "ШКОЛЬНЫМ УЧИТЕЛЕМ",
      "РАДИОВЕДУЩИМ",
      "СПОРТИВНЫМ ТРЕНЕРОМ"
    ],
    "opts_en": [
      "STAND-UP COMEDIAN",
      "HIGH SCHOOL TEACHER",
      "RADIO TALK HOST",
      "FOOTBALL COACH"
    ],
    "ans": 0,
    "fact": "Луи Андерсон создал сериал по мотивам собственного детства в многодетной семье и получил за него две дневные премии «Эмми».",
    "fact_en": "Louie Anderson based the show on his own childhood in a large family and won two Daytime Emmy Awards for his performance."
  },
  {
    "id": 40,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "КАКУЮ КОРОННУЮ ФРАЗУ ПОСТОЯННО ПРОИЗНОСИЛ ОТЕЦ ЛУИ АНДЕРСОНА?",
    "q_en": "WHAT WAS THE FAMOUS CATCHPHRASE OF LOUIE'S FATHER, ANDY ANDERSON?",
    "opts": [
      "«Я ВСЕ СЛЫШАЛ!»",
      "«ЭТО МОЙ ГАЗОН!»",
      "«БЕГОМ В КРОВАТЬ!»",
      "«ДЕНЕГ НЕТ!»"
    ],
    "opts_en": [
      "'I HEARD THAT!'",
      "'GET OFF MY LAWN!'",
      "'GO TO BED!'",
      "'MONEY DOESN'T GROW ON TREES!'"
    ],
    "ans": 0,
    "fact": "Стоило кому-то прошептать колкость в адрес отца даже в другой комнате, как Энди тут же отзывался фирменным: «Я все слышал!»",
    "fact_en": "Whenever anyone whispered a remark about him from across the house, Andy immediately shouted, 'I heard that!'"
  },
  {
    "id": 41,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "КАКОГО ЦВЕТА БЫЛ ЛЮБИМЫЙ АВТОМОБИЛЬ «РАМБЛЕР» (RAMBLER) ОТЦА ЛУИ?",
    "q_en": "WHAT COLOR WAS ANDY ANDERSON'S BELOVED RAMBLER AUTOMOBILE?",
    "opts": [
      "ЗЕЛЕНОГО",
      "СИНЕГО",
      "КРАСНОГО",
      "БЕЛОГО"
    ],
    "opts_en": [
      "GREEN",
      "BLUE",
      "RED",
      "WHITE"
    ],
    "ans": 0,
    "fact": "Старенький зеленый Rambler Classic был главной гордостью Энди Андерсона, который мыл и чинил его каждые выходные.",
    "fact_en": "The old green Rambler Classic was Andy Anderson's pride and joy, which he washed and tinkered with every weekend."
  },
  {
    "id": 42,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "КАК ЗОВУТ ПЯТИЛЕТНЕГО МЛАДШЕГО БРАТА ЛУИ?",
    "q_en": "WHAT IS THE NAME OF LOUIE'S FIVE-YEAR-OLD YOUNGER BROTHER?",
    "opts": [
      "ТОММИ",
      "МАЙКЛ",
      "ЧАККИ",
      "ДЭННИ"
    ],
    "opts_en": [
      "TOMMY",
      "MICHAEL",
      "CHUCKY",
      "DANNY"
    ],
    "ans": 0,
    "fact": "В реальной жизни Томми был самым младшим из одиннадцати детей в семье Андерсонов.",
    "fact_en": "In real life, Tommy was the youngest of the eleven children in the Anderson family."
  },
  {
    "id": 43,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "КАК ЗОВУТ МАМУ ЛУИ В СЕМЬЕ АНДЕРСОНОВ?",
    "q_en": "WHAT IS THE NAME OF LOUIE'S KIND-HEARTED MOTHER?",
    "opts": [
      "ОРА АНДЕРСОН",
      "МАРТА АНДЕРСОН",
      "ХЕЛЕН АНДЕРСОН",
      "ЭДНА АНДЕРСОН"
    ],
    "opts_en": [
      "ORA ANDERSON",
      "MARTHA ANDERSON",
      "HELEN ANDERSON",
      "EDNA ANDERSON"
    ],
    "ans": 0,
    "fact": "Ора была единственным человеком в доме, способным одним спокойным словом остудить пыл мужа Энди.",
    "fact_en": "Ora was the emotional anchor of the family and the only person who could calm Andy down with a single word."
  },
  {
    "id": 44,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "В КАКОМ ШТАТЕ США (ГОРОДОК СИДАР-НОЛЛ) ПРОИСХОДИТ ДЕЙСТВИЕ «ЖИЗНИ С ЛУИ»?",
    "q_en": "IN WHICH U.S. STATE (IN THE TOWN OF CEDAR KNOLL) IS 'LIFE WITH LOUIE' SET?",
    "opts": [
      "ВИСКОНСИН",
      "ТЕХАС",
      "КАЛИФОРНИЯ",
      "ФЛОРИДА"
    ],
    "opts_en": [
      "WISCONSIN",
      "TEXAS",
      "CALIFORNIA",
      "FLORIDA"
    ],
    "ans": 0,
    "fact": "Снежные зимы Сидар-Нолла списаны с детства самого Луи Андерсона на Среднем Западе США.",
    "fact_en": "The snowy winters of Cedar Knoll, Wisconsin were inspired by Louie Anderson's upbringing in the American Midwest."
  },
  {
    "id": 45,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "КАК ЗОВУТ ШКОЛЬНОГО ХУЛИГАНА, ДРАЗНЯЩЕГО ЛУИ, ЧЬЯ МАТЬ ОРЕТ ЕЩЕ ГРОМЧЕ ОТЦА ЛУИ?",
    "q_en": "WHAT IS THE NAME OF THE SCHOOL BULLY WHO TEASES LOUIE AND HAS AN EVEN LOUDER MOTHER?",
    "opts": [
      "ГЛЕН ГЛЕНН",
      "ПИТЕР ЛИК",
      "БИЗИ",
      "КРЕЙГ БЕННЕТТ"
    ],
    "opts_en": [
      "GLEN GLENN",
      "PETER LIK",
      "BEEZY",
      "CRAIG BENNETT"
    ],
    "ans": 0,
    "fact": "Громогласная мать Глена по имени Джен держала в страхе всех соседей в Сидар-Нолле.",
    "fact_en": "Glen's booming mother, Jen Glenn, intimidated the entire Cedar Knoll neighborhood."
  },
  {
    "id": 46,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "КАК ЗОВУТ ВЫСОКОГО САРКАСТИЧНОГО ЛУЧШЕГО ДРУГА ЛУИ, КОТОРЫЙ ПОСТОЯННО ЕГО ПОДКАЛЫВАЕТ?",
    "q_en": "WHAT IS THE NAME OF LOUIE'S TALL, SARCASTIC BEST FRIEND WHO CONSTANTLY TEASES HIM?",
    "opts": [
      "МАЙКЛ ГРЮНВАЛЬД",
      "ДЭННИ ПИКЕТТ",
      "АРТУР ВАНДЕРВОЛЛ",
      "ФРЕДДИ ФЕЙ"
    ],
    "opts_en": [
      "MICHAEL GRUNEWALD",
      "DANNY PICKETT",
      "ARTHUR VANDERWALL",
      "FREDDIE FAY"
    ],
    "ans": 0,
    "fact": "Майкл Грюнвальд из обеспеченной семьи — ближайший приятель Луи, обожающий подшучивать над ним с абсолютно невозмутимым лицом.",
    "fact_en": "Coming from a well-off family, deadpan Michael Grunewald is Louie's closest friend and loves teasing him with a straight face."
  },
  {
    "id": 47,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "КАК ЗОВУТ ОДНОКЛАССНИЦУ, В КОТОРУЮ БЫЛ ВЛЮБЛЕН ЛУИ АНДЕРСОН?",
    "q_en": "WHAT IS THE NAME OF THE CLASSMATE WHO WAS LOUIE'S CHILDHOOD CRUSH?",
    "opts": [
      "ДЖИННИ ХАРПЕР",
      "ЛОРИ МАКНИ",
      "ПЕННИ ГРАНТ",
      "НЭНСИ ФРЭНСИС"
    ],
    "opts_en": [
      "JEANNIE HARPER",
      "LORI MACKNEY",
      "PENNY GRANT",
      "NANCY FRANCIS"
    ],
    "ans": 0,
    "fact": "Джинни Харпер всегда заступалась за Луи, когда одноклассники подшучивали над ним.",
    "fact_en": "Jeannie Harper always stood up for Louie whenever Glen Glenn or other kids teased him."
  },
  {
    "id": 48,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "ГДЕ РАБОТАЛ ОТЕЦ ЛУИ АНДЕРСОНА?",
    "q_en": "WHERE DID LOUIE'S FATHER, ANDY ANDERSON, WORK?",
    "opts": [
      "НА ТРАКТОРНОМ ЗАВОДЕ",
      "НА БУМАЖНОЙ ФАБРИКЕ",
      "В АВТОМАСТЕРСКОЙ",
      "НА ПОЧТЕ"
    ],
    "opts_en": [
      "AT THE TRACTOR FACTORY",
      "AT THE PAPER MILL",
      "AT AN AUTO REPAIR SHOP",
      "AT THE POST OFFICE"
    ],
    "ans": 0,
    "fact": "Энди работал на тракторном заводе и каждую бытовую ситуацию дома сравнивал со своей службой во Второй мировой.",
    "fact_en": "Andy worked at a tractor plant and turned every minor household event into a dramatic World War II story."
  },
  {
    "id": 49,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "КАКОГО ДОМАШНЕГО ПИТОМЦА ЛУИ ЗАВЕЛ, КОГДА ОТЕЦ НЕ РАЗРЕШИЛ КУПИТЬ СОБАКУ?",
    "q_en": "WHAT PET DID LOUIE GET WHEN HIS FATHER REFUSED TO LET HIM HAVE A DOG?",
    "opts": [
      "ЗОЛОТУЮ РЫБКУ ПЕРЕЦ",
      "ПОПУГАЯ КЕШУ",
      "ХОМЯКА ЧАККИ",
      "ЧЕРЕПАХУ РОККИ"
    ],
    "opts_en": [
      "A GOLDFISH NAMED PEPPER",
      "A PARROT NAMED POLLY",
      "A HAMSTER NAMED CHUCKY",
      "A TURTLE NAMED ROCKY"
    ],
    "ans": 0,
    "fact": "В серии «Рыбка по имени Перец» Луи относился к золотой рыбке как к настоящему псу и даже гулял с аквариумом.",
    "fact_en": "In 'A Fish Called Pepper', Louie treated his goldfish like a real dog and even carried the fishbowl around on walks."
  },
  {
    "id": 50,
    "cat": "Жизнь с Луи",
    "cat_en": "Life with Louie",
    "q": "КАКУЮ КОМАНДУ УЧИТЕЛЬ ФИЗКУЛЬТУРЫ ТРЕНЕР РОКУЭЛЛ ПОСТОЯННО ДАВАЛ ЛУИ НА УРОКАХ?",
    "q_en": "WHAT DID GYM TEACHER COACH ROCKWELL CONSTANTLY SHOUT AT LOUIE IN 'LIFE WITH LOUIE'?",
    "opts": [
      "«АНДЕРСОН, ТРИ КРУГА!»",
      "«АНДЕРСОН, ДВАДЦАТЬ ОТЖИМАНИЙ!»",
      "«АНДЕРСОН, НА СКАМЕЙКУ!»",
      "«АНДЕРСОН, КАНАТ!»"
    ],
    "opts_en": [
      "'ANDERSON, GIVE ME THREE LAPS!'",
      "'ANDERSON, TWENTY PUSH-UPS!'",
      "'ANDERSON, HIT THE BENCH!'",
      "'ANDERSON, CLIMB THE ROPE!'"
    ],
    "ans": 0,
    "fact": "Суровый тренер Рокуэлл со свистком во рту заставлял Луи бегать круги по спортзалу за любое замечание.",
    "fact_en": "Strict Coach Rockwell blew his whistle and made Louie run laps around the gym for every minor remark."
  },
  {
    "id": 51,
    "cat": "Детки из класса 402",
    "cat_en": "The Kids from Room 402",
    "q": "КАК ЗОВУТ ПРОНИЦАТЕЛЬНУЮ УЧИТЕЛЬНИЦУ КЛАССА 402?",
    "q_en": "WHAT IS THE NAME OF THE SHARP-WITTED TEACHER OF ROOM 402?",
    "opts": [
      "МИСС ГРЕЙВС",
      "МИССИС БЕССЕР",
      "МИСС СТИВЕНС",
      "МИСС ФРИЗЗЛ"
    ],
    "opts_en": [
      "MISS GRAVES",
      "MRS. BESSER",
      "MISS STEVENS",
      "MS. FRIZZLE"
    ],
    "ans": 0,
    "fact": "Мисс Грейси Грейвс всегда на шаг впереди своих учеников и пресекает любую авантюру еще до того, как она начнется.",
    "fact_en": "Miss Gracie Graves is always one step ahead of her students and foils their schemes before they even start."
  },
  {
    "id": 52,
    "cat": "Детки из класса 402",
    "cat_en": "The Kids from Room 402",
    "q": "КОРНЯМИ ИЗ КАКОЙ СТРАНЫ ГОРДИТСЯ УЧЕНИЦА ПОЛЛИ МАКШЕЙН, ОБОЖАЮЩАЯ КОЗ?",
    "q_en": "WHICH COUNTRY'S HERITAGE IS GOAT-LOVING STUDENT POLLY MCSHANE PROUD OF?",
    "opts": [
      "ИЗ ЛИТВЫ",
      "ИЗ ШОТЛАНДИИ",
      "ИЗ ШВЕЦИИ",
      "ИЗ КАНАДЫ"
    ],
    "opts_en": [
      "LITHUANIA",
      "SCOTLAND",
      "SWEDEN",
      "CANADA"
    ],
    "ans": 0,
    "fact": "Полли гордится литовскими традициями, коллекционирует ложки и обожает свою козочку по кличке Шница.",
    "fact_en": "Polly is fiercely proud of her Lithuanian heritage, collects spoons, and adores her pet goat Schnitzy."
  },
  {
    "id": 53,
    "cat": "Детки из класса 402",
    "cat_en": "The Kids from Room 402",
    "q": "КТО В КЛАССЕ 402 ПОСТОЯННО СИМУЛИРУЕТ БОЛЕЗНИ И СПИСЫВАЕТ, ЧТОБЫ НЕ УЧИТЬ УРОКИ?",
    "q_en": "WHICH STUDENT IN ROOM 402 CONSTANTLY FAKES ILLNESSES TO SKIP TESTS?",
    "opts": [
      "ДЖЕССИ МАККОЙ",
      "ВИННИ НАСТА",
      "АРТУР ВАНДЕРВОЛЛ",
      "ФРЕДДИ ФЕЙ"
    ],
    "opts_en": [
      "JESSE MCCOY",
      "VINNIE NASTA",
      "ARTHUR VANDERWALL",
      "FREDDIE FAY"
    ],
    "ans": 0,
    "fact": "Мать Джесси чрезмерно опекает сына и верит в любую его простуду, чем Джесси беззастенчиво пользуется.",
    "fact_en": "Jesse's overprotective mother falls for every fake fever he invents to stay home from school."
  },
  {
    "id": 54,
    "cat": "Детки из класса 402",
    "cat_en": "The Kids from Room 402",
    "q": "КТО ИЗ УЧЕНИКОВ КЛАССА 402 ПОСТОЯННО ПРОВОРАЧИВАЕТ КОММЕРЧЕСКИЕ СХЕМЫ В ШКОЛЕ?",
    "q_en": "WHICH STUDENT IN ROOM 402 IS ALWAYS RUNNING UNDERGROUND BUSINESS SCHEMES AT SCHOOL?",
    "opts": [
      "АРТУР ВАНДЕРВОЛЛ",
      "ДЖЕССИ МАККОЙ",
      "ВИННИ НАСТА",
      "ДЭННИ ПИКЕТТ"
    ],
    "opts_en": [
      "ARTHUR VANDERWALL",
      "JESSE MCCOY",
      "VINNIE NASTA",
      "DANNY PICKETT"
    ],
    "ans": 0,
    "fact": "Предприимчивый Артур открывал в школе платную библиотеку, агентство нянь и продажу «страховок» от наказаний.",
    "fact_en": "Enterprising Arthur ran everything from a paid lending library to a backyard daycare to make a quick buck."
  },
  {
    "id": 55,
    "cat": "Детки из класса 402",
    "cat_en": "The Kids from Room 402",
    "q": "КАКАЯ САМОУВЕРЕННАЯ УЧЕНИЦА КЛАССА 402 МЕЧТАЕТ БЫТЬ САМОЙ ПОПУЛЯРНОЙ ДЕВОЧКОЙ В ШКОЛЕ?",
    "q_en": "WHICH BOSSY STUDENT IN ROOM 402 IS OBSESSED WITH BEING THE MOST POPULAR GIRL IN SCHOOL?",
    "opts": [
      "НЭНСИ ФРЭНСИС",
      "ПЕННИ ГРАНТ",
      "ПОЛЛИ МАКШЕЙН",
      "ГАББИ"
    ],
    "opts_en": [
      "NANCY FRANCIS",
      "PENNY GRANT",
      "POLLY MCSHANE",
      "GABRIELLE"
    ],
    "ans": 0,
    "fact": "Нэнси помешана на своем авторитете среди сверстников, но из-за собственного упрямства часто остается в дураках.",
    "fact_en": "Nancy is obsessed with popularity and social status, though her stubbornness often backfires."
  },
  {
    "id": 56,
    "cat": "Детки из класса 402",
    "cat_en": "The Kids from Room 402",
    "q": "КАК ЗОВУТ ЛУЧШЕГО ДРУГА И НАПАРНИКА ДЖЕССИ МАККОЯ В КЛАССЕ 402?",
    "q_en": "WHO IS JESSE MCCOY'S BEST FRIEND AND FELLOW PRANKSTER IN ROOM 402?",
    "opts": [
      "ВИННИ НАСТА",
      "ФРЕДДИ ФЕЙ",
      "САНДЖЕЙ",
      "ПИГГИ"
    ],
    "opts_en": [
      "VINNIE NASTA",
      "FREDDIE FAY",
      "SANJAY",
      "PIGGY"
    ],
    "ans": 0,
    "fact": "Винни и Джесси сидят на задних партах и постоянно ищут самый легкий способ сдать школьный проект.",
    "fact_en": "Vinnie and Jesse sit in the back row and always look for shortcuts on every school assignment."
  },
  {
    "id": 57,
    "cat": "Детки из класса 402",
    "cat_en": "The Kids from Room 402",
    "q": "КТО ЯВЛЯЕТСЯ САМОЙ ДОБРОЙ И ПРИЛЕЖНОЙ УЧЕНИЦЕЙ КЛАССА 402, С КОТОРОЙ ДРУЖИТ НЭНСИ?",
    "q_en": "WHO IS THE KINDEST AND MOST HONEST STUDENT IN ROOM 402?",
    "opts": [
      "ПЕННИ ГРАНТ",
      "ПОЛЛИ МАКШЕЙН",
      "ДЖОРДАН",
      "ЛОРИ МАКНИ"
    ],
    "opts_en": [
      "PENNY GRANT",
      "POLLY MCSHANE",
      "JORDAN",
      "LORI MACKNEY"
    ],
    "ans": 0,
    "fact": "Когда Пенни совершает хотя бы мелкий проступок, ее начинает мучить совесть до тех пор, пока она сама во всем не признается.",
    "fact_en": "Whenever Penny commits even the smallest mistake, her conscience bothers her until she confesses."
  },
  {
    "id": 58,
    "cat": "Детки из класса 402",
    "cat_en": "The Kids from Room 402",
    "q": "КАК ЗОВУТ ДИРЕКТОРА ШКОЛЫ, В КОТОРОЙ НАХОДИТСЯ КЛАСС 402?",
    "q_en": "WHAT IS THE NAME OF THE SCHOOL PRINCIPAL IN 'THE KIDS FROM ROOM 402'?",
    "opts": [
      "МИСТЕР БЕССЕР",
      "МИСТЕР ДЕРОЗА",
      "МИСТЕР ХАТЧИНС",
      "МИСТЕР СМИТ"
    ],
    "opts_en": [
      "MR. BESSER",
      "MR. DEROSA",
      "MR. HUTCHINS",
      "MR. SMITH"
    ],
    "ans": 0,
    "fact": "Суетливый директор Стюарт Бессер плохо справляется с управлением школой и во всем полагается на мисс Грейвс.",
    "fact_en": "Frazzled Principal Stuart Besser struggles to run the school and relies heavily on Miss Graves."
  },
  {
    "id": 59,
    "cat": "Детки из класса 402",
    "cat_en": "The Kids from Room 402",
    "q": "КАК ЗОВУТ ШКОЛЬНОГО ХУЛИГАНА, ДЕРЖАЩЕГО В СТРАХЕ УЧЕНИКОВ КЛАССА 402?",
    "q_en": "WHAT IS THE NAME OF THE SCHOOLYARD BULLY FEARED BY THE KIDS OF ROOM 402?",
    "opts": [
      "ЗАК",
      "ГЛЕН",
      "БУТЧ",
      "КРЕЙГ"
    ],
    "opts_en": [
      "ZACK",
      "GLEN",
      "BUTCH",
      "CRAIG"
    ],
    "ans": 0,
    "fact": "Зак держит в страхе школьный двор и коридоры, из-за чего Джесси и Винни постоянно ищут обходные пути.",
    "fact_en": "Zack terrorizes the hallway and playground, forcing Jesse and Vinnie to constantly plan escape routes."
  },
  {
    "id": 60,
    "cat": "Детки из класса 402",
    "cat_en": "The Kids from Room 402",
    "q": "КАКАЯ УЧЕНИЦА ИЗ КЛАССА 402 ЖИВЕТ В САМОЙ БОГАТОЙ СЕМЬЕ, НО СКРЫВАЕТ СВОЕ БОГАТСТВО?",
    "q_en": "WHICH STUDENT IN ROOM 402 COMES FROM A VERY WEALTHY FAMILY BUT TRIES TO HIDE IT?",
    "opts": [
      "ДЖОРДАН",
      "ГАББИ",
      "ПЕННИ",
      "МЭРИ-ЭНН"
    ],
    "opts_en": [
      "JORDAN",
      "GABRIELLE",
      "PENNY",
      "MARY-ANN"
    ],
    "ans": 0,
    "fact": "У семьи Джордан огромный особняк с бассейном и лимузин, но она стесняется роскоши, в то время как Нэнси мечтает к ней напроситься.",
    "fact_en": "Jordan lives in a mansion with a limousine and pool, which makes Nancy desperate to become her best friend."
  },
  {
    "id": 61,
    "cat": "Тотали Спайс!",
    "cat_en": "Totally Spies!",
    "q": "КАК ЗОВУТ ТРЕХ ГЛАВНЫХ ГЕРОИНЬ МУЛЬТСЕРИАЛА «ТОТАЛИ СПАЙС!»?",
    "q_en": "WHAT ARE THE NAMES OF THE THREE MAIN HEROINES OF 'TOTALLY SPIES!'?",
    "opts": [
      "СЭМ, КЛОВЕР И АЛЕКС",
      "ВИЛЛ, ИРМА И КОРНЕЛИЯ",
      "БЛУМ, СТЕЛЛА И ФЛОРА",
      "МЭНДИ, КЭТ И ДОМИНИК"
    ],
    "opts_en": [
      "SAM, CLOVER, AND ALEX",
      "WILL, IRMA, AND CORNELIA",
      "BLOOM, STELLA, AND FLORA",
      "MANDY, CAITLIN, AND DOMINIQUE"
    ],
    "ans": 0,
    "fact": "В первых четырех сезонах девушки учатся в старшей школе Беверли-Хиллз, а в пятом поступают в университет Малибу.",
    "fact_en": "The trio attend Beverly Hills High in the first four seasons before moving on to Mali-U in season five."
  },
  {
    "id": 62,
    "cat": "Тотали Спайс!",
    "cat_en": "Totally Spies!",
    "q": "КАК НАЗЫВАЕТСЯ СЕКРЕТНАЯ ОРГАНИЗАЦИЯ ПОД РУКОВОДСТВОМ ДЖЕРРИ, НА КОТОРУЮ РАБОТАЮТ ШПИОНКИ?",
    "q_en": "WHAT IS THE NAME OF THE SECRET AGENCY LED BY JERRY WHERE THE GIRLS WORK?",
    "opts": [
      "WOOHP (ВОЗЛ)",
      "S.H.I.E.L.D.",
      "M.B.C.",
      "A.T.O.M."
    ],
    "opts_en": [
      "WOOHP",
      "S.H.I.E.L.D.",
      "M.B.C.",
      "A.T.O.M."
    ],
    "ans": 0,
    "fact": "Аббревиатура расшифровывается как World Organization of Human Protection (Всемирная организация защиты людей).",
    "fact_en": "WOOHP stands for the World Organization of Human Protection, founded and headed by Jerry Lewis."
  },
  {
    "id": 63,
    "cat": "Тотали Спайс!",
    "cat_en": "Totally Spies!",
    "q": "КАКОЙ ПРЕДМЕТ КОСМЕТИКИ СЛУЖИТ ШПИОНКАМ ГЛАВНЫМ КОММУНИКАТОРОМ ДЛЯ СВЯЗИ С ДЖЕРРИ?",
    "q_en": "WHICH MAKEUP ITEM SERVES AS THE SPIES' PRIMARY COMMUNICATOR WITH JERRY?",
    "opts": [
      "КОМПАКТ-ПУДРА",
      "ГУБНАЯ ПОМАДА",
      "ТУШЬ ДЛЯ РЕСНИЦ",
      "ФЛАКОН ДУХОВ"
    ],
    "opts_en": [
      "COMPOWDER (POWDER COMPACT)",
      "LASER LIPSTICK",
      "MASCARA WAND",
      "PERFUME BOTTLE"
    ],
    "ans": 0,
    "fact": "В русском дубляже гаджет называли «компакт-пудра» или «ксенопудра» (в оригинале Compowder).",
    "fact_en": "Known as the Compowder in English and 'Ksenopudra' in the Russian dub, it functions as a video phone and scanner."
  },
  {
    "id": 64,
    "cat": "Тотали Спайс!",
    "cat_en": "Totally Spies!",
    "q": "КАК ЗОВУТ ГЛАВНУЮ ШКОЛЬНУЮ СОПЕРНИЦУ КЛОВЕР?",
    "q_en": "WHAT IS THE NAME OF CLOVER'S ARCH-RIVAL AT BEVERLY HILLS HIGH?",
    "opts": [
      "МЭНДИ",
      "БРИТНИ",
      "ТИФФАНИ",
      "НЭНСИ"
    ],
    "opts_en": [
      "MANDY",
      "BRITNEY",
      "TIFFANY",
      "NANCY"
    ],
    "ans": 0,
    "fact": "В нескольких сериях Мэнди случайно попадала в WOOHP и даже становилась временной шпионкой в фиолетовом костюме.",
    "fact_en": "In a few episodes, Mandy accidentally ended up at WOOHP and briefly became a spy wearing a purple catsuit."
  },
  {
    "id": 65,
    "cat": "Тотали Спайс!",
    "cat_en": "Totally Spies!",
    "q": "КАКОГО ЦВЕТА ШПИОНСКИЙ КОМБИНЕЗОН НОСИТ СЭМ В МУЛЬТСЕРИАЛЕ «ТОТАЛИ СПАЙС!»?",
    "q_en": "WHAT COLOR CATSUIT DOES SAM WEAR ON MISSIONS?",
    "opts": [
      "ЗЕЛЕНОГО",
      "КРАСНОГО",
      "ЖЕЛТОГО",
      "СИНЕГО"
    ],
    "opts_en": [
      "GREEN",
      "RED",
      "YELLOW",
      "BLUE"
    ],
    "ans": 0,
    "fact": "Сэм носит зеленый костюм, Кловер — красный, Алекс — желтый, а Бритни — темно-синий.",
    "fact_en": "Sam wears green, Clover wears red, Alex wears yellow, and recurring spy Britney wears blue."
  },
  {
    "id": 66,
    "cat": "Тотали Спайс!",
    "cat_en": "Totally Spies!",
    "q": "КАК ЗВАЛИ КОМПЬЮТЕРНУЮ СИСТЕМУ WOOHP В ТРЕТЬЕМ И ЧЕТВЕРТОМ СЕЗОНАХ, ВЫДАВАВШУЮ ШПИОНКАМ ГАДЖЕТЫ?",
    "q_en": "WHAT WAS THE NAME OF WOOHP'S ARTIFICIAL INTELLIGENCE SYSTEM IN SEASONS 3 AND 4?",
    "opts": [
      "ГЛЭДИС",
      "ДЖАРВИС",
      "КАРЕН",
      "СИРИУС"
    ],
    "opts_en": [
      "G.L.A.D.I.S.",
      "J.A.R.V.I.S.",
      "K.A.R.E.N.",
      "S.I.R.I.U.S."
    ],
    "ans": 0,
    "fact": "Искусственный интеллект ГЛЭДИС обладал собственным характером и постоянно пререкался с Джерри.",
    "fact_en": "G.L.A.D.I.S. (Gadget Lending and Distribution Interactive System) had a sassy attitude and often argued with Jerry."
  },
  {
    "id": 67,
    "cat": "Тотали Спайс!",
    "cat_en": "Totally Spies!",
    "q": "КТО СОЗДАЛ ПРЕСТУПНЫЙ СИНДИКАТ ЛАМОС, ЧТОБЫ ОТОМСТИТЬ ДЖЕРРИ И WOOHP?",
    "q_en": "WHO FOUNDED THE EVIL ORGANIZATION L.A.M.O.S. TO TAKE REVENGE ON JERRY?",
    "opts": [
      "ТЕРЕНС, БРАТ ДЖЕРРИ",
      "ДИРЕКТОР ШКОЛЫ",
      "ОТЕЦ МЭНДИ",
      "БЫВШИЙ АГЕНТ ВОЗЛ"
    ],
    "opts_en": [
      "TERENCE, JERRY'S TWIN",
      "THE SCHOOL PRINCIPAL",
      "MANDY'S FATHER",
      "A ROGUE WOOHP AGENT"
    ],
    "ans": 0,
    "fact": "Теренс Льюис, брат-близнец Джерри, затаил на него обиду с детства и объединил старых врагов шпионок в одну организацию.",
    "fact_en": "Terence Lewis held a grudge against his twin brother Jerry since childhood and united the spies' worst foes."
  },
  {
    "id": 68,
    "cat": "Чародейки",
    "cat_en": "W.I.T.C.H.",
    "q": "КАК НАЗЫВАЕТСЯ АРТЕФАКТ В ВИДЕ РОЗОВОГО КРИСТАЛЛА, КОТОРЫЙ ХРАНИТ ВИЛЛ ВАНДОМ?",
    "q_en": "WHAT IS THE MAGICAL PENDANT ENTRUSTED TO WILL VANDOM?",
    "opts": [
      "СЕРДЦЕ КАНДРАКАРА",
      "ОКО МЕРИДИАНА",
      "ПЕЧАТЬ ФОБОСА",
      "КРИСТАЛЛ ЭЛИОН"
    ],
    "opts_en": [
      "THE HEART OF KANDRAKAR",
      "THE EYE OF MERIDIAN",
      "THE SEAL OF PHOBOS",
      "THE CRYSTAL OF ELYON"
    ],
    "ans": 0,
    "fact": "Сердце Кандракара объединяет силы пяти стихий, позволяет девочкам перевоплощаться в Стражниц и закрывать порталы в Завесе.",
    "fact_en": "The Heart of Kandrakar unites the five elements, lets the girls transform into Guardians, and seals portals in the Veil."
  },
  {
    "id": 69,
    "cat": "Чародейки",
    "cat_en": "W.I.T.C.H.",
    "q": "КАКОЙ СТИХИЕЙ УПРАВЛЯЕТ КОРНЕЛИЯ ХЕЙЛ?",
    "q_en": "WHICH ELEMENT DOES CORNELIA HALE COMMAND?",
    "opts": [
      "ЗЕМЛЕЙ",
      "ВОДОЙ",
      "ОГНЕМ",
      "ВОЗДУХОМ"
    ],
    "opts_en": [
      "EARTH",
      "WATER",
      "FIRE",
      "AIR"
    ],
    "ans": 0,
    "fact": "Вода подчиняется Ирме, Огонь контролирует Тарани, Воздухом управляет Хай Лин, а Вилл владеет Квинтэссенцией.",
    "fact_en": "Irma controls Water, Taranee commands Fire, Hay Lin rules Air, Cornelia controls Earth, and Will wields Quintessence."
  },
  {
    "id": 70,
    "cat": "Чародейки",
    "cat_en": "W.I.T.C.H.",
    "q": "КТО УЗУРПИРОВАЛ ВЛАСТЬ В МЕРИДИАНЕ В ПЕРВОМ СЕЗОНЕ И ОХОТИЛСЯ ЗА СВОЕЙ СЕСТРОЙ ЭЛИОН?",
    "q_en": "WHO USURPED THE THRONE OF MERIDIAN IN SEASON 1 AND HUNTED HIS SISTER ELYON?",
    "opts": [
      "КНЯЗЬ ФОБОС",
      "ЛОРД СЕДРИК",
      "НЕРИССА",
      "КАЛЕБ"
    ],
    "opts_en": [
      "PRINCE PHOBOS",
      "LORD CEDRIC",
      "NERISSA",
      "CALEB"
    ],
    "ans": 0,
    "fact": "По законам Меридиана трон передается по женской линии, поэтому Фобос пытался лишить сил законную наследницу Элион.",
    "fact_en": "Because Meridian's crown passes through the female line, Phobos sought to drain the power of the true heir, Elyon."
  },
  {
    "id": 71,
    "cat": "Чародейки",
    "cat_en": "W.I.T.C.H.",
    "q": "КАК ЗОВУТ ЛИДЕРА ПОВСТАНЦЕВ МЕРИДИАНА И ВОЗЛЮБЛЕННОГО КОРНЕЛИИ?",
    "q_en": "WHAT IS THE NAME OF THE MERIDIAN REBEL LEADER AND CORNELIA'S LOVE INTEREST?",
    "opts": [
      "КАЛЕБ",
      "МЭТТ ОЛСЕН",
      "ОЛДАРН",
      "ВАТЕК"
    ],
    "opts_en": [
      "CALEB",
      "MATT OLSEN",
      "ALDARN",
      "VATHEK"
    ],
    "ans": 0,
    "fact": "В мультсериале Калеб возглавил повстанцев Меридиана против Фобоса, а во втором сезоне узнал, что его матерью была сама Нерисса.",
    "fact_en": "In the animated series, Caleb led the Meridian rebellion against Phobos and later discovered in season two that Nerissa was his mother."
  },
  {
    "id": 72,
    "cat": "Чародейки",
    "cat_en": "W.I.T.C.H.",
    "q": "КАК ЗОВУТ ЗЕЛЕНОГО ПРОВОДНИКА-ПАСЛИНГА, КОТОРЫЙ УМЕЕТ НАХОДИТЬ ПОРТАЛЫ В ЗАВЕСЕ ПО ЗАПАХУ?",
    "q_en": "WHAT IS THE NAME OF THE SMELLY GREEN PASSLING WHO SNIFFS OUT PORTALS IN THE VEIL?",
    "opts": [
      "БЛАНК",
      "ДЖИК",
      "МИСТЕР ХАГГЛЗ",
      "СНАК"
    ],
    "opts_en": [
      "BLUNK",
      "JEEK",
      "MR. HUGGLES",
      "SNUK"
    ],
    "ans": 0,
    "fact": "Паслинг Бланк обожает земные свалки и говорит о себе исключительно в третьем лице.",
    "fact_en": "Blunk loves scavenging Earth's trash heaps and always refers to himself in the third person."
  },
  {
    "id": 73,
    "cat": "Чародейки",
    "cat_en": "W.I.T.C.H.",
    "q": "В КАКОЕ СУЩЕСТВО ТРАНСФОРМИРОВАЛСЯ ЛОРД СЕДРИК, ГЛАВНЫЙ ПОМОЩНИК КНЯЗЯ ФОБОСА?",
    "q_en": "INTO WHAT CREATURE DID PRINCE PHOBOS'S GENERAL, LORD CEDRIC, TRANSFORM?",
    "opts": [
      "В ГИГАНТСКОГО ЗМЕЯ",
      "В ЧЕРНОГО ДРАКОНА",
      "В КАМЕННОГО ГОЛЕМА",
      "В БОЛЬШОГО ОБОРОТНЯ"
    ],
    "opts_en": [
      "A GIANT SERPENT",
      "A BLACK DRAGON",
      "A STONE GOLEM",
      "A HUGE WEREWOLF"
    ],
    "ans": 0,
    "fact": "На Земле Седрик маскировался под обычного владельца букинистического магазина в городе Хизерфилд.",
    "fact_en": "On Earth, Cedric disguised himself as a polite antiquarian bookstore owner in Heatherfield."
  },
  {
    "id": 74,
    "cat": "Чародейки",
    "cat_en": "W.I.T.C.H.",
    "q": "КТО СТАЛ ГЛАВНЫМ АНТАГОНИСТОМ ВТОРОГО СЕЗОНА «ЧАРОДЕЕК»?",
    "q_en": "WHO WAS THE MAIN ANTAGONIST OF THE SECOND SEASON OF 'W.I.T.C.H.'?",
    "opts": [
      "НЕРИССА",
      "КАДМА",
      "ГАЛИНОР",
      "ОРАКУЛ"
    ],
    "opts_en": [
      "NERISSA",
      "KADMA",
      "HALINOR",
      "THE ORACLE"
    ],
    "ans": 0,
    "fact": "Нерисса подчинила себе бывших Стражниц предыдущего поколения, чтобы вернуть власть над Сердцем Кандракара.",
    "fact_en": "Nerissa corrupted her former fellow Guardians of Kandrakar in a bid to reclaim the Heart."
  },
  {
    "id": 75,
    "cat": "Галактический футбол",
    "cat_en": "Galactik Football",
    "q": "КАК НАЗЫВАЕТСЯ КОМАНДА С ПЛАНЕТЫ АКИЛЛИАНА, КОТОРУЮ СОБРАЛ ТРЕНЕР АРЧ?",
    "q_en": "WHAT IS THE NAME OF THE TEAM FROM PLANET AKILLIAN ASSEMBLED BY COACH AARCH?",
    "opts": [
      "СНОУ КИДС (SNOW KIDS)",
      "ШЭДОУС (SHADOWS)",
      "ЛАЙТНИНГС (LIGHTNINGS)",
      "РАЙКЕРС (RYKERS)"
    ],
    "opts_en": [
      "SNOW KIDS",
      "SHADOWS",
      "LIGHTNINGS",
      "RYKERS"
    ],
    "ans": 0,
    "fact": "За 15 лет до начала сериала на Акиллиане произошел взрыв Мета-потока, вызвавший на планете ледниковый период.",
    "fact_en": "Fifteen years before the series began, a Meta-Flux explosion plunged planet Akillian into an ice age."
  },
  {
    "id": 76,
    "cat": "Галактический футбол",
    "cat_en": "Galactik Football",
    "q": "КАК НАЗЫВАЕТСЯ ЭНЕРГИЯ ПЛАНЕТЫ АКИЛЛИАНА, ДАЮЩАЯ ИГРОКАМ СВЕРХСПОСОБНОСТИ?",
    "q_en": "WHAT IS THE NAME OF AKILLIAN'S MAGICAL FLUX ENERGY USED BY THE SNOW KIDS?",
    "opts": [
      "ДЫХАНИЕ АКИЛЛИАНЫ",
      "СМОГ",
      "ЛУЧ КСЕНОНА",
      "РЕВ (THE ROAR)"
    ],
    "opts_en": [
      "THE BREATH OF AKILLIAN",
      "THE SMOG",
      "THE XENON RAY",
      "THE ROAR"
    ],
    "ans": 0,
    "fact": "У каждой планеты в сериале свой Поток: игроки Акиллианы используют голубое «Дыхание», а команда «Шэдоус» владеет темным «Смогом».",
    "fact_en": "Each planet has its own Flux: the Snow Kids channel the blue Breath of Akillian, while the Shadows use the dark Smog."
  },
  {
    "id": 77,
    "cat": "Галактический футбол",
    "cat_en": "Galactik Football",
    "q": "ПОД КАКИМ НОМЕРОМ В НАПАДЕНИИ «СНОУ КИДС» ИГРАЛ ГЛАВНЫЙ БОМБАРДИР ДЖОК?",
    "q_en": "WHAT JERSEY NUMBER DID STAR STRIKER D'JOK WEAR FOR THE SNOW KIDS?",
    "opts": [
      "ПОД НОМЕРОМ 9",
      "ПОД НОМЕРОМ 10",
      "ПОД НОМЕРОМ 7",
      "ПОД НОМЕРОМ 11"
    ],
    "opts_en": [
      "NUMBER 9",
      "NUMBER 10",
      "NUMBER 7",
      "NUMBER 11"
    ],
    "ans": 0,
    "fact": "Под номером 3 выступал его лучший друг Майкро-Айс, а под номером 5 играл капитан команды Рокет.",
    "fact_en": "His best friend Micro-Ice wore number 3, while team captain Rocket wore number 5."
  },
  {
    "id": 78,
    "cat": "Галактический футбол",
    "cat_en": "Galactik Football",
    "q": "КАК ЗОВУТ ВРАТАРЯ «СНОУ КИДС», СПОСОБНОГО ОТБИВАТЬ МЯЧИ ДАЖЕ В ПОЛУСНЕ?",
    "q_en": "WHAT IS THE NAME OF THE SNOW KIDS GOALKEEPER WHO OFTEN NAPS IN THE GOALPOST?",
    "opts": [
      "АХИТО",
      "ТРАН",
      "СИНЕД",
      "КЛЭМП"
    ],
    "opts_en": [
      "AHITO",
      "THRAN",
      "SINEDD",
      "CLAMP"
    ],
    "ans": 0,
    "fact": "Ахито и защитник Тран являются родными братьями-близнецами, а внезапная сонливость вратаря вызвана последствиями Великого Оледенения.",
    "fact_en": "Ahito and defender Thran are twin brothers, and Ahito's narcolepsy is a side effect of the Great Freeze."
  },
  {
    "id": 79,
    "cat": "Галактический футбол",
    "cat_en": "Galactik Football",
    "q": "В КАКУЮ КОМАНДУ УШЕЛ ФОРВАРД СИНЕД ПОСЛЕ КОНФЛИКТА С АРЧЕМ В НАЧАЛЕ ПЕРВОГО СЕЗОНА?",
    "q_en": "WHICH RIVAL TEAM DID SINEDD JOIN AFTER LEAVING THE SNOW KIDS?",
    "opts": [
      "ШЭДОУС (ТЕНИ)",
      "САЙКЛОПС (ЦИКЛОПЫ)",
      "ПИРАТС (ПИРАТЫ)",
      "ВОМБАТС (ВОМБАТЫ)"
    ],
    "opts_en": [
      "THE SHADOWS",
      "THE CYCLOPS",
      "THE PIRATES",
      "THE WOMBATS"
    ],
    "ans": 0,
    "fact": "В «Шэдоус» Синеда переманил бывший одноклубник и давний соперник Арча, тренер Артегор Нексус.",
    "fact_en": "Sinedd was recruited to the Shadows by Aarch's former teammate and bitter rival, Coach Artegor Nexus."
  },
  {
    "id": 80,
    "cat": "Галактический футбол",
    "cat_en": "Galactik Football",
    "q": "КАК НАЗЫВАЕТСЯ КОСМИЧЕСКИЙ СТАДИОН, НА КОТОРОМ ПРОВОДЯТСЯ МАТЧИ КУБКА ГАЛАКТИЧЕСКОГО ФУТБОЛА?",
    "q_en": "WHAT IS THE NAME OF THE GIANT SPACE STADIUM HOSTING THE GALACTIK FOOTBALL CUP?",
    "opts": [
      "СТАДИОН «ГЕНЕЗИС»",
      "АРЕНА «ОЛИМП»",
      "КУПОЛ «ОРИОН»",
      "СТАНЦИЯ «НЕКСУС»"
    ],
    "opts_en": [
      "GENESIS STADIUM",
      "OLYMPUS ARENA",
      "ORION DOME",
      "NEXUS STATION"
    ],
    "ans": 0,
    "fact": "Гигантский стадион-спутник «Генезис» является нейтральной территорией, где запрещено использовать Поток вне футбольного поля.",
    "fact_en": "Orbital Genesis Stadium is neutral territory where using Flux outside official matches is strictly prohibited."
  },
  {
    "id": 81,
    "cat": "Человек-паук (1994)",
    "cat_en": "Spider-Man (1994)",
    "q": "В КАКОЙ НЬЮ-ЙОРКСКОЙ ГАЗЕТЕ ПИТЕР ПАРКЕР РАБОТАЛ ВНЕШТАТНЫМ ФОТОГРАФОМ В МУЛЬТСЕРИАЛЕ «ЧЕЛОВЕК-ПАУК» (1994)?",
    "q_en": "FOR WHICH NEW YORK NEWSPAPER DID PETER PARKER WORK AS A FREELANCE PHOTOGRAPHER IN 'SPIDER-MAN' (1994)?",
    "opts": [
      "«ДЕЙЛИ БЬЮГЛ»",
      "«ДЕЙЛИ ПЛЭНЕТ»",
      "«НЬЮ-ЙОРК СТАР»",
      "«ГОТЭМ ГАЗЕТТ»"
    ],
    "opts_en": [
      "THE DAILY BUGLE",
      "THE DAILY PLANET",
      "THE NEW YORK STAR",
      "THE GOTHAM GAZETTE"
    ],
    "ans": 0,
    "fact": "Главный редактор «Дейли Бьюгл» Джей Джона Джеймсон покупал у Питера снимки Человека-паука для разгромных статей.",
    "fact_en": "Daily Bugle publisher J. Jonah Jameson bought Peter's Spider-Man photos to print front-page attacks against the hero."
  },
  {
    "id": 82,
    "cat": "Человек-паук (1994)",
    "cat_en": "Spider-Man (1994)",
    "q": "В КОГО ПРЕВРАТИЛСЯ РЕПОРТЕР ЭДДИ БРОК ПОСЛЕ СЛИЯНИЯ С ИНОПЛАНЕТНЫМ ЧЕРНЫМ СИМБИОТОМ В «ЧЕЛОВЕКЕ-ПАУКЕ» (1994)?",
    "q_en": "WHO DID REPORTER EDDIE BROCK BECOME AFTER BONDING WITH THE ALIEN SYMBIOTE IN 'SPIDER-MAN' (1994)?",
    "opts": [
      "В ВЕНОМА",
      "В КАРНАЖА",
      "В ЯЩЕРА",
      "В МИСТЕРИО"
    ],
    "opts_en": [
      "VENOM",
      "CARNAGE",
      "THE LIZARD",
      "MYSTERIO"
    ],
    "ans": 0,
    "fact": "В культовом русском дубляже Венома также называли «Черной Смертью», а сам симбиот попал на Землю на шаттле Джона Джеймсона после экспедиции к астероиду.",
    "fact_en": "In the classic Russian dub Venom was also called 'Black Death', after the symbiote reached Earth aboard John Jameson's space shuttle from an asteroid mission."
  },
  {
    "id": 83,
    "cat": "Вуншпунш",
    "cat_en": "Wunschpunsch",
    "q": "КАКИЕ ДВА ДОМАШНИХ ПИТОМЦА КАЖДУЮ СЕРИЮ СНИМАЮТ ЗАКЛЯТИЯ КОЛДУНОВ В МУЛЬТСЕРИАЛЕ «ВУНШПУНШ»?",
    "q_en": "WHICH TWO PETS BREAK THE SORCERERS' CURSES IN EVERY EPISODE OF 'WUNSCHPUNSCH'?",
    "opts": [
      "КОТ МЯУРИЦИО И ВОРОН ЯКОБ",
      "ПЕС БРЕЙН И КОТ ЛУКСОР",
      "КРЫСА СНАК И КОТ ИК",
      "ДВА РОБОТА-ШПИОНА"
    ],
    "opts_en": [
      "MAURIZIO THE CAT AND JACOB THE RAVEN",
      "BRAIN THE DOG AND LUXOR THE CAT",
      "SNUK THE RAT AND EEK THE CAT",
      "TWO ROBOT SPIES"
    ],
    "ans": 0,
    "fact": "Кот Мяурицио и ворон Якоб тайно работают на Совет животных и спасают город от проклятий Бубоника и Тирании.",
    "fact_en": "Maurizio and Jacob are undercover agents of the High Council of Animals assigned to thwart their masters."
  },
  {
    "id": 84,
    "cat": "Кот Ик",
    "cat_en": "Eek! The Cat",
    "q": "КАКОЙ КОРОННОЙ ФРАЗОЙ ФИОЛЕТОВЫЙ КОТ ИК ОПРАВДЫВАЕТ СВОЕ ЖЕЛАНИЕ ВСЕМ ПОМОЧЬ?",
    "q_en": "WHAT IS EEK THE CAT'S FAMOUS OPTIMISTIC MOTTO?",
    "opts": [
      "«ПОМОГАТЬ НИКОГДА НЕ БОЛЬНО!»",
      "«У КОШКИ ДЕВЯТЬ ЖИЗНЕЙ!»",
      "«ДОБРО ВСЕГДА ВЕРНЕТСЯ!»",
      "«ГЛАВНОЕ — НЕ УНЫВАТЬ!»"
    ],
    "opts_en": [
      "IT NEVER HURTS TO HELP!",
      "A CAT HAS NINE LIVES!",
      "KINDNESS ALWAYS PAYS OFF!",
      "NEVER GIVE UP ON FRIENDS!"
    ],
    "ans": 0,
    "fact": "В оригинале фраза звучит как «It never hurts to help!», после чего на Ика неизменно обрушивается очередная катастрофа.",
    "fact_en": "Every time Eek says 'It never hurts to help!', his good deed immediately results in slapstick disaster for him."
  },
  {
    "id": 85,
    "cat": "Кот Ик",
    "cat_en": "Eek! The Cat",
    "q": "КАК ЗОВУТ СТОРОЖЕВОГО ПСА С АКУЛЬЕЙ ПАСТЬЮ, ОХРАНЯЮЩЕГО ДВОР КОШКИ АННАБЕЛЬ?",
    "q_en": "WHAT IS THE NAME OF ANNABELLE'S FEROCIOUS GUARD DOG WHO IS HALF-SHARK?",
    "opts": [
      "ШАРКИ",
      "СПАЙК",
      "БУТЧ",
      "РЕКС"
    ],
    "opts_en": [
      "SHARKY",
      "SPIKE",
      "BUTCH",
      "REX"
    ],
    "ans": 0,
    "fact": "Пес-акула Шарки (Sharky the Sharkdog) живет в будке у дома розовой кошки Аннабель и устраивает на Ика настоящую охоту.",
    "fact_en": "Sharky the Sharkdog guards the yard of Eek's girlfriend Annabelle and relentlessly chases Eek."
  },
  {
    "id": 86,
    "cat": "Бешеный Джек Пират",
    "cat_en": "Mad Jack the Pirate",
    "q": "КАК ЗОВУТ КРЫСУ, ЕДИНСТВЕННОГО МАТРОСА И ПОМОЩНИКА БЕШЕНОГО ДЖЕКА ПИРАТА?",
    "q_en": "WHAT IS THE NAME OF CAPTAIN MAD JACK'S LOYAL RAT FIRST MATE?",
    "opts": [
      "СНАК",
      "СКРЭТ",
      "РИККИ",
      "ПИНК"
    ],
    "opts_en": [
      "SNUK",
      "SCRAT",
      "RIKKI",
      "PINKY"
    ],
    "ans": 0,
    "fact": "Мультсериал создан Биллом Коппом (автором «Кота Ика») и отличается фирменным абсурдным юмором и разрушением четвертой стены.",
    "fact_en": "Created by Bill Kopp (who also made 'Eek! The Cat'), the show is famous for its fourth-wall breaks and dry humor."
  },
  {
    "id": 87,
    "cat": "Кид vs Кэт",
    "cat_en": "Kid vs. Kat",
    "q": "КЕМ НА САМОМ ДЕЛЕ ЯВЛЯЕТСЯ ЛЫСЫЙ ФИОЛЕТОВЫЙ КОТ МИСТЕР КЭТ В МУЛЬТСЕРИАЛЕ «КИД VS КЭТ»?",
    "q_en": "WHAT IS MR. KAT'S TRUE IDENTITY IN 'KID VS. KAT'?",
    "opts": [
      "ИНОПЛАНЕТНЫМ АГЕНТОМ",
      "СЕКРЕТНЫМ РОБОТОМ",
      "МУТАНТОМ ИЗ ЛАБОРАТОРИИ",
      "ЗАКОЛДОВАННЫМ УЧЕНЫМ"
    ],
    "opts_en": [
      "AN ALIEN AGENT",
      "A SECRET ROBOT",
      "A LAB MUTANT",
      "A CURSED SCIENTIST"
    ],
    "ans": 0,
    "fact": "Мистер Кэт был отправлен на Землю, чтобы наладить поставки рыбных хлопьев «Fishy Frisky Bits» на родную планету.",
    "fact_en": "Mr. Kat is an alien soldier sent to Earth to secure a supply of Fishy Frisky Bits for his home planet."
  },
  {
    "id": 88,
    "cat": "Кид vs Кэт",
    "cat_en": "Kid vs. Kat",
    "q": "КАК ЗОВУТ ГЛАВНОГО ГЕРОЯ «КИД VS КЭТ», КОТОРОГО РОДИТЕЛИ И СЕСТРА МИЛЛИ ВИНЯТ ВО ВСЕХ ПРОДЕЛКАХ КОТА?",
    "q_en": "WHAT IS THE NAME OF THE BOY IN 'KID VS. KAT' WHO GETS BLAMED FOR ALL OF MR. KAT'S SCHEMES?",
    "opts": [
      "КУП БАРТОНБУРГЕР",
      "ДЕННИС ЧАН",
      "ДЖИММИ КУЛ",
      "ЭНДИ ЛАРКИН"
    ],
    "opts_en": [
      "COOP BURTONBURGER",
      "DENNIS CHAN",
      "JIMMY TWO-SHOES",
      "ANDY LARKIN"
    ],
    "ans": 0,
    "fact": "«Кид vs Кэт» стал одним из самых популярных хитов финальной эпохи российского телеканала Jetix перед его переходом в Канал Disney 10 августа 2010 года.",
    "fact_en": "'Kid vs. Kat' became one of the biggest hits of Jetix Russia's final era before the channel rebranded to Disney Channel on August 10, 2010."
  },
  {
    "id": 89,
    "cat": "Тутенштейн",
    "cat_en": "Tutenstein",
    "q": "В КАКОМ ЗДАНИИ ОТ УДАРА МОЛНИИ ОЖИЛА МУМИЯ ЮНОГО ФАРАОНА В МУЛЬТСЕРИАЛЕ «ТУТЕНШТЕЙН»?",
    "q_en": "IN WHICH BUILDING DID A LIGHTNING STRIKE AWAKEN THE BOY PHARAOH MUMMY IN 'TUTENSTEIN'?",
    "opts": [
      "В ИСТОРИЧЕСКОМ МУЗЕЕ",
      "В ШКОЛЬНОЙ БИБЛИОТЕКЕ",
      "В НАУЧНОЙ ЛАБОРАТОРИИ",
      "В ГОРОДСКОМ ТЕАТРЕ"
    ],
    "opts_en": [
      "AT THE MUSEUM",
      "IN THE SCHOOL LIBRARY",
      "IN A SCIENCE LAB",
      "AT THE CITY THEATER"
    ],
    "ans": 0,
    "fact": "Школьница Клео Картер случайно разбудила мумию юного фараона Тутанхенсетамуна (Тутенштейна) в зале музея во время грозы.",
    "fact_en": "Student Cleo Carter accidentally awakened the mummy of young Pharaoh Tutankhensetamun (Tutenstein) inside the museum during a storm."
  },
  {
    "id": 90,
    "cat": "Тутенштейн",
    "cat_en": "Tutenstein",
    "q": "КАКОЙ ДРЕВНЕЕГИПЕТСКИЙ БОГ ПЫТАЕТСЯ ОТОБРАТЬ У ТУТЕНШТЕЙНА МАГИЧЕСКИЙ СКИПЕТР УАС?",
    "q_en": "WHICH ANCIENT EGYPTIAN GOD OF CHAOS TRIES TO STEAL TUTENSTEIN'S SCEPTER OF WAS?",
    "opts": [
      "СЕТ",
      "ОСИРИС",
      "РА",
      "ТОТ"
    ],
    "opts_en": [
      "SET",
      "OSIRIS",
      "RA",
      "THOTH"
    ],
    "ans": 0,
    "fact": "Вместе с Клео и получившим дар речи котом Луксором Тутенштейн защищает Скипетр Уас от бога хаоса Сета.",
    "fact_en": "Alongside Cleo and her talking cat Luxor, Tutenstein protects the Scepter of Was from Set, the god of chaos."
  },
  {
    "id": 91,
    "cat": "Соник Икс",
    "cat_en": "Sonic X",
    "q": "СКОЛЬКО ИЗУМРУДОВ ХАОСА НУЖНО СОБРАТЬ В «СОНИК ИКС» ДЛЯ ПЕРЕХОДА В СУПЕРФОРМУ?",
    "q_en": "HOW MANY CHAOS EMERALDS ARE NEEDED TO TRANSFORM INTO SUPER SONIC IN 'SONIC X'?",
    "opts": [
      "СЕМЬ",
      "ПЯТЬ",
      "ДЕСЯТЬ",
      "ДВЕНАДЦАТЬ"
    ],
    "opts_en": [
      "SEVEN",
      "FIVE",
      "TEN",
      "TWELVE"
    ],
    "ans": 0,
    "fact": "Семь Изумрудов Хаоса дают Сонику золотую неуязвимую форму Супер-Соника и способность управлять пространством.",
    "fact_en": "Collecting all seven Chaos Emeralds unlocks the golden Super Sonic form and powers Chaos Control."
  },
  {
    "id": 92,
    "cat": "Соник Икс",
    "cat_en": "Sonic X",
    "q": "КАК ЗОВУТ МАЛЬЧИКА, В ДОМЕ КОТОРОГО ПОСЕЛИЛИСЬ СОНИК И ЕГО ДРУЗЬЯ ПОСЛЕ ПЕРЕМЕЩЕНИЯ НА ЗЕМЛЮ?",
    "q_en": "WHAT IS THE NAME OF THE HUMAN BOY WHO LET SONIC AND HIS FRIENDS LIVE IN HIS MANSION?",
    "opts": [
      "КРИС ТОРНДАЙК",
      "СЭМ СПИД",
      "ДЭННИ",
      "БИЛЛИ"
    ],
    "opts_en": [
      "CHRIS THORNDYKE",
      "SAM SPEED",
      "DANNY",
      "BILLY"
    ],
    "ans": 0,
    "fact": "Дедушка Криса, профессор Чак Торндайк, помогал Тейлзу модернизировать самолет «Торнадо».",
    "fact_en": "Chris's grandfather, scientist Chuck Thorndyke, helped Tails upgrade the X-Tornado biplane."
  },
  {
    "id": 93,
    "cat": "Инспектор Гаджет",
    "cat_en": "Inspector Gadget",
    "q": "КТО НА САМОМ ДЕЛЕ РАСКРЫВАЕТ ПРЕСТУПЛЕНИЯ ДОКТОРА КЛО ВМЕСТО РАССЕЯННОГО ИНСПЕКТОРА ГАДЖЕТА?",
    "q_en": "WHO ACTUALLY SOLVES EVERY M.A.D. CASE BEHIND CLUELESS INSPECTOR GADGET'S BACK?",
    "opts": [
      "ПЕННИ И ПЕС БРЕЙН",
      "ШЕФ КУИМБИ",
      "КАПРАЛ КЕЙПМЕН",
      "ПРОФЕССОР ФОН СЛИКШТЕЙН"
    ],
    "opts_en": [
      "PENNY AND BRAIN",
      "CHIEF QUIMBY",
      "CORPORAL CAPEMAN",
      "PROFESSOR VON SLICKSTEIN"
    ],
    "ans": 0,
    "fact": "Пенни координирует пса Брейна с помощью высокотехнологичной компьютерной книги и наручных часов.",
    "fact_en": "Penny uses her high-tech computer book and utility watch to guide Brain while Gadget takes the credit."
  },
  {
    "id": 94,
    "cat": "Обан: Звездные гонки",
    "cat_en": "Oban Star-Racers",
    "q": "КАКОЙ ПСЕВДОНИМ ВЗЯЛА ЕВА ВЭЙ В МУЛЬТСЕРИАЛЕ «ОБАН: ЗВЕЗДНЫЕ ГОНКИ», ПОПАВ В КОМАНДУ СВОЕГО ОТЦА?",
    "q_en": "WHAT ALIAS DID EVA WEI USE WHEN JOINING HER FATHER'S RACING TEAM IN 'OBAN STAR-RACERS'?",
    "opts": [
      "МОЛЛИ",
      "АЙКА",
      "ДЖОРДАН",
      "МИРА"
    ],
    "opts_en": [
      "MOLLY",
      "AIKKA",
      "JORDAN",
      "MIRA"
    ],
    "ans": 0,
    "fact": "Франко-японский сериал создавался в Токио студиями Sav! The World и Hal Film Maker в течение пяти лет.",
    "fact_en": "This French-Japanese co-production was developed in Tokyo by Sav! The World and Hal Film Maker."
  },
  {
    "id": 95,
    "cat": "A.T.O.M.",
    "cat_en": "A.T.O.M.",
    "q": "КТО ВОЗГЛАВЛЯЛ ПЯТЕРКУ ИСПЫТАТЕЛЕЙ В МУЛЬТСЕРИАЛЕ «A.T.O.M.» (ALPHA TEENS ON MACHINES)?",
    "q_en": "WHO WAS THE LEADER OF THE FIVE TEEN TESTERS IN 'A.T.O.M. (ALPHA TEENS ON MACHINES)'?",
    "opts": [
      "АКСЕЛЬ",
      "ШАРК",
      "ХОУК",
      "КИНГ"
    ],
    "opts_en": [
      "AXEL",
      "SHARK",
      "HAWK",
      "KING"
    ],
    "ans": 0,
    "fact": "Мультсериал производился специально по заказу телеканала Jetix в сотрудничестве с компанией Hasbro.",
    "fact_en": "The action series was commissioned directly by Jetix Europe in partnership with toy manufacturer Hasbro."
  },
  {
    "id": 96,
    "cat": "Инь Янь Йо!",
    "cat_en": "Yin Yang Yo!",
    "q": "К КАКОМУ ВИДУ ЖИВОТНЫХ ПРИНАДЛЕЖИТ МАСТЕР ЙО, НАСТАВНИК КРОЛИКОВ ИНЬ И ЯНЬ?",
    "q_en": "WHAT KIND OF ANIMAL IS MASTER YO, THE WOO FOO TEACHER OF YIN AND YANG?",
    "opts": [
      "ПАНДА",
      "БАРСУК",
      "КОАЛА",
      "МЕДВЕДЬ ГРИЗЛИ"
    ],
    "opts_en": [
      "A PANDA",
      "A BADGER",
      "A KOALA",
      "A GRIZZLY BEAR"
    ],
    "ans": 0,
    "fact": "«Инь Янь Йо!» стал одним из самых рейтинговых проектов собственного производства Jetix Animation Concepts.",
    "fact_en": "Created by Bob Boyle, 'Yin Yang Yo!' had the highest-rated premiere in Jetix Animation Concepts history."
  },
  {
    "id": 97,
    "cat": "Джимми Кул",
    "cat_en": "Jimmy Two-Shoes",
    "q": "КАК НАЗЫВАЕТСЯ ГОРОД, В КОТОРОМ РАЗВОРАЧИВАЕТСЯ ДЕЙСТВИЕ МУЛЬТСЕРИАЛА «ДЖИММИ КУЛ»?",
    "q_en": "WHAT IS THE NAME OF THE GLOOMY TOWN WHERE 'JIMMY TWO-SHOES' TAKES PLACE?",
    "opts": [
      "МИЗЕРИВИЛЛЬ",
      "ХИЗЕРФИЛД",
      "ИСТ-ГЕКЛ",
      "ШУГАДЗУМ"
    ],
    "opts_en": [
      "MISERYVILLE",
      "HEATHERFIELD",
      "EAST GACKLE",
      "SHUGAZOOM"
    ],
    "ans": 0,
    "fact": "В оригинале сериал называется «Jimmy Two-Shoes», а городом уныния Мизеривиллем правит Люциус Ужасный VII.",
    "fact_en": "Miseryville is run by Lucius Heinous VII, whose mission to keep everyone miserable is constantly ruined by cheerful Jimmy."
  },
  {
    "id": 98,
    "cat": "Пукка",
    "cat_en": "Pucca",
    "q": "КАК ЗОВУТ МОЛЧАЛИВОГО НИНДЗЯ, В КОТОРОГО ВЛЮБЛЕНА ГЛАВНАЯ ГЕРОИНЯ МУЛЬТСЕРИАЛА «ПУККА»?",
    "q_en": "WHAT IS THE NAME OF THE SILENT NINJA WHOM PUCCA IS MADLY IN LOVE WITH?",
    "opts": [
      "ГАРУ",
      "ТОБЕ",
      "АБИО",
      "ЧИНГ"
    ],
    "opts_en": [
      "GARU",
      "TOBE",
      "ABYO",
      "CHING"
    ],
    "ans": 0,
    "fact": "Изначально «Пукка» появилась в 2000 году в Южной Корее как серия коротких интернет-роликов и открыток.",
    "fact_en": "Pucca originated in South Korea in 2000 as a series of Flash animated e-cards created by VOOZ."
  },
  {
    "id": 99,
    "cat": "H2O: Просто добавь воды",
    "cat_en": "H2O: Just Add Water",
    "q": "КАК НАЗЫВАЕТСЯ ВУЛКАНИЧЕСКИЙ ОСТРОВ С ЛУННЫМ ПРУДОМ В СЕРИАЛЕ «H2O: ПРОСТО ДОБАВЬ ВОДЫ»?",
    "q_en": "WHAT IS THE NAME OF THE VOLCANIC ISLAND WITH THE MOON POOL IN 'H2O: JUST ADD WATER'?",
    "opts": [
      "ОСТРОВ МАКО",
      "ОСТРОВ КАКО",
      "ОСТРОВ РИКО",
      "ОСТРОВ ТИКИ"
    ],
    "opts_en": [
      "MAKO ISLAND",
      "KAKO ISLAND",
      "RIKO ISLAND",
      "TIKI ISLAND"
    ],
    "ans": 0,
    "fact": "Австралийский сериал выходил в вечернем эфире Jetix и снимался на реальном побережье Голд-Кост в Квинсленде.",
    "fact_en": "The hit Australian teen series aired on Jetix and was filmed on location along Queensland's Gold Coast."
  },
  {
    "id": 100,
    "cat": "Телеканал Jetix",
    "cat_en": "Jetix Channel",
    "q": "КАКОЙ ТЕЛЕКАНАЛ ВЕЩАЛ НА ЧАСТОТЕ JETIX ДО ЕГО РЕБРЕНДИНГА В ЯНВАРЕ 2005 ГОДА?",
    "q_en": "WHICH TELEVISION CHANNEL PRECEDED JETIX BEFORE ITS REBRANDING IN 2004-2005?",
    "opts": [
      "FOX KIDS",
      "CARTOON NETWORK",
      "NICKELODEON",
      "DISNEY CHANNEL"
    ],
    "opts_en": [
      "FOX KIDS",
      "CARTOON NETWORK",
      "NICKELODEON",
      "DISNEY CHANNEL"
    ],
    "ans": 0,
    "fact": "После покупки медиагруппы Fox Family компанией Disney канал Fox Kids переименовали в Jetix, а 10 августа 2010 года его сменил Канал Disney.",
    "fact_en": "Following Disney's acquisition of Fox Family Worldwide, Fox Kids was rebranded into Jetix."
  }
];

export const QUESTIONS_DB: QuizQuestion[] = [...BASE_QUESTIONS, ...EXTRA_QUESTIONS];

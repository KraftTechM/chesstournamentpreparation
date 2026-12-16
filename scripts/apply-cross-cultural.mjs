import fs from "node:fs";
import path from "node:path";

const messagesDir = path.resolve("apps/web/src/messages");

function deepMerge(target, source) {
  for (const [k, v] of Object.entries(source)) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const base =
        target[k] && typeof target[k] === "object" && !Array.isArray(target[k])
          ? target[k]
          : {};
      target[k] = deepMerge(base, v);
    } else {
      target[k] = v;
    }
  }
  return target;
}

const enAdditions = {
  nav: {
    prepareT60: "T-60 Minutes",
    prepareT24: "T-24 Hours & Night Before",
    prepareOpening: "Opening & Structure Anchor",
    prepareTilt: "Tilt & Blunder Reset",
    preparePostRound: "Post-Round Decompression",
  },
  prepare: {
    routineLabel: "Routine",
    routineCore: "T-60 Core (15 min)",
    routineFull: "T-60 Full — cross-cultural cues (17 min)",
  },
  routines: {
    tMinus60Full: {
      name: "T-60 minutes — Full",
      steps: [
        {
          id: "1",
          label: "Detachment & result letting go",
          detail:
            "Inspired by Aparigraha and Karma Yoga: release attachment to rating, standings, and previous rounds. Commit to Ahimsa — mistakes are board problems, not personal failures.",
          durationSec: 90,
        },
        {
          id: "2",
          label: "Breathing 4-6",
          detail:
            "Inhale 4, exhale 6. Six cycles. Slow nasal breathing to lower pre-game cortisol.",
          durationSec: 120,
        },
        {
          id: "3",
          label: "Physical readiness primer",
          detail:
            "Brisk walking, posture opening, light aerobic movement to boost cerebral blood flow — Soviet school.",
          durationSec: 240,
        },
        {
          id: "4",
          label: "Hydrate & snack",
          detail: "Drink water. Small snack if you are hungry.",
          durationSec: 60,
        },
        {
          id: "5",
          label: "Pattern-to-plan bridge",
          detail:
            "Chinese positional discipline: name 2–3 key pawn breaks and the squares/pieces that define harmony in your opening.",
          durationSec: 120,
        },
        {
          id: "6",
          label: "Light tactical warm-up",
          detail:
            "3–5 easy puzzles. Success rate matters, volume does not.",
          durationSec: 240,
        },
        {
          id: "7",
          label: "First-move & clock discipline cue",
          detail:
            "Slow down on critical early transitions rather than blitzing memorized moves. Scan checks, captures, threats before pressing the clock.",
          durationSec: 60,
        },
        {
          id: "8",
          label: "Visualise first moves",
          detail:
            "Picture your opening. Calm, confident, no analysis.",
          durationSec: 120,
        },
      ],
    },
  },
  prepareModules: {
    t24: {
      breadcrumb: "T-24 Hours",
      kicker: "Rest & study cut-off",
      title: "T-24 Hours & Night Before",
      lead: "Protect working memory and remove morning friction. The night before is for rest and logistics, not cramming.",
      sections: [
        {
          title: "Hard study cut-off",
          items: [
            "Stop heavy opening memorization and engine analysis 2–3 hours before sleep to protect working memory.",
            "If you must review, keep it to light model games or structure notes for 10–15 minutes.",
          ],
        },
        {
          title: "Logistics & gear check",
          items: [
            "Prepare tournament essentials: water, light brain-friendly snacks, pen, comfortable layers.",
            "Check travel time, board location, pairings, and clock settings the night before.",
            "Eliminate morning friction so the body and mind can stay calm.",
          ],
        },
        {
          title: "Sleep protection",
          items: [
            "Prioritize consistent sleep timing over late-night preparation.",
            "Dim screens 60 minutes before bed. Keep the room cool and dark.",
            "A tired brain calculates less and tilts faster — sleep is part of opening preparation.",
          ],
        },
      ],
      note: "Rest is preparation. A fresh mind with three clear ideas beats a tired mind with thirty memorized lines.",
      ctaLabel: "Open T-60 routine",
      ctaHref: "/prepare",
    },
    opening: {
      breadcrumb: "Opening Anchor",
      kicker: "Light recall, zero cramming",
      title: "Opening & Structure Anchor",
      lead: "Build confidence and familiarity without triggering anxiety.",
      sections: [
        {
          title: "Goal",
          items: [
            "Feel at home in your openings without fragile, computer-deep lines.",
            "Arrive at the board with plans, not a memorization script.",
          ],
        },
        {
          title: "Method",
          items: [
            "Review typical pawn structures, model games, and core middlegame plans.",
            "Ask: what are the 2–3 key pawn breaks in my expected structures?",
            "Ask: which squares and pieces define harmony in my opening?",
            "Stop while it still feels easy. Do not turn recall into cramming.",
          ],
        },
      ],
      note: "Chinese positional discipline: overall harmony, piece coordination, and strategic clarity over isolated move-hunting.",
      ctaLabel: "Start T-60 routine",
      ctaHref: "/prepare",
    },
    tilt: {
      breadcrumb: "Tilt Reset",
      kicker: "In-game & between rounds",
      title: "Tilt & Blunder Reset",
      lead: "A structured reset after a mistake or a painful loss. Accept the position as a fresh puzzle.",
      sections: [
        {
          title: "Stop — Breathe — Accept",
          items: [
            "Pause for one slow exhale after a mistake or a painful loss.",
            "Accept the current position as a fresh puzzle rather than trying to “win back” lost rating or advantage recklessly.",
            "Do not start a forcing, speculative attack just to punish yourself or the opponent.",
          ],
        },
        {
          title: "Emotional neutrality",
          items: [
            "Separate self-worth from individual game results.",
            "Name the emotion silently: tilted, anxious, tired, flat.",
            "Return to the board: checks, captures, threats. One move at a time.",
          ],
        },
        {
          title: "Self-compassion cue (Ahimsa)",
          items: [
            "Commit to not berating yourself if you make an inaccuracy during the game.",
            "Treat mistakes as objective board problems to solve, not personal failures.",
          ],
        },
        {
          title: "Result letting go",
          items: [
            "Inspired by Aparigraha (non-attachment) and Karma Yoga (focus on quality of action over outcome).",
            "Consciously release attachment to rating changes, tournament standings, or previous rounds.",
          ],
        },
      ],
      note: "You are not your last move. The next position is a new problem.",
      ctaLabel: "Open between-round reset",
      ctaHref: "/reset",
    },
    postRound: {
      breadcrumb: "Post-Round",
      kicker: "Cooldown routine · 10–15 min",
      title: "Post-Round Decompression",
      lead: "A 10–15 minute cooldown after the game ends — before engine checks, especially on multi-round days.",
      sections: [
        {
          title: "1. Step away (5 min)",
          items: [
            "Step outside or walk away from the playing hall.",
            "No chess talk, no engine, no immediate post-mortem.",
          ],
        },
        {
          title: "2. Hydrate and refuel (2 min)",
          items: [
            "Drink water. Eat a light snack.",
            "Check posture and take a few slow breaths.",
          ],
        },
        {
          title: "3. Objective notes (3–5 min)",
          items: [
            "Jot down 2–3 brief objective impressions: time management, emotional moments, critical positions.",
            "Write one thing you leave behind from this round.",
            "Only after this, and only if calm, open the engine.",
          ],
        },
        {
          title: "4. Decide the next step",
          items: [
            "Rest, eat, walk again before the next round.",
            "If it is a multi-round day, protect energy over extra analysis.",
          ],
        },
      ],
      note: "Journal first, engine later. Analysis while emotions are hot reinforces tilt.",
      ctaLabel: "Open journal",
      ctaHref: "/journal",
    },
  },
  traditions: {
    selectLabel: "Choose a tradition",
    philosophyLabel: "Philosophy",
    practiceLabel: "Practice",
    applicationLabel: "Practical application",
    items: [
      {
        id: "indian",
        name: "Indian",
        philosophy:
          "Yoga asanas, pranayama (breath regulation), mindfulness meditation, and non-attachment to outcomes.",
        practice:
          "Gentle spinal and hip mobility, slow nasal breathing, present-moment attention.",
        application:
          "Mind & Breath Module: 3–5 minutes of breath and attention training to lower pre-game cortisol and emotional tilt.",
      },
      {
        id: "soviet",
        name: "Soviet / Russian",
        philosophy:
          "Structured daily regimes, outdoor walks and sports, strict opening hygiene, and disciplined post-game analysis.",
        practice:
          "Regime, physical conditioning, sleep protection, objective error categorization.",
        application:
          "Tournament Regime Checklist: enforce sleep, outdoor movement, an early cut-off for heavy opening cramming, and objective review.",
      },
      {
        id: "chinese",
        name: "Chinese",
        philosophy:
          "Structural balance, piece coordination, patience in quiet positions, and collective analytical discipline.",
        practice:
          "Identify pawn imbalances, weak squares, and long-term plans rather than forcing tactics.",
        application:
          "Structure & Balance Warm-Up: ask about key pawn breaks and squares that define harmony in your opening.",
      },
      {
        id: "international",
        name: "International / Modern GM",
        philosophy:
          "3D board visualization, sensory and screen boundaries, and rapid emotional reset protocols.",
        practice:
          "Digital sunset, physical board transition, structured reset after blunders.",
        application:
          "Digital Sunset & Board Transition: put away screens before the round, shift to a physical board for OTB, and apply a structured reset after mistakes.",
      },
    ],
  },
  methods: {
    traditionsKicker: "Cross-cultural traditions",
    traditionsTitle: "How different chess cultures prepare",
    traditionsLead:
      "Indian breath and non-attachment, Soviet regime and physical base, Chinese structure and harmony, modern GM sensory boundaries — use the dropdown to compare.",
  },
};

const ukAdditions = {
  nav: {
    prepareT60: "T-60 хвилин",
    prepareT24: "За 24 години та ніч перед туром",
    prepareOpening: "Дебютний якір і структура",
    prepareTilt: "Скидання тильту й зевків",
    preparePostRound: "Післяігрова декомпресія",
  },
  prepare: {
    routineLabel: "Рутина",
    routineCore: "T-60 базова (15 хв)",
    routineFull: "T-60 повна — крос-культурні підказки (17 хв)",
  },
  routines: {
    tMinus60Full: {
      name: "T-60 хвилин — повна",
      steps: [
        {
          id: "1",
          label: "Відсторонення й відпускання результату",
          detail:
            "Натхненно Апаріграхою та Карма-йогою: відпусти прив'язаність до рейтингу, місць і попередніх турів. Пообіцяй Ахімсу — помилки це задачі на дошці, а не особисті провали.",
          durationSec: 90,
        },
        {
          id: "2",
          label: "Дихання 4-6",
          detail:
            "Вдих на 4, видих на 6. Шість циклів. Повільне носове дихання знижує передігровий кортизол.",
          durationSec: 120,
        },
        {
          id: "3",
          label: "Фізична розминка",
          detail:
            "Швидка ходьба, розкриття постави, легкий аеробний рух для посилення мозкового кровотоку — радянська школа.",
          durationSec: 240,
        },
        {
          id: "4",
          label: "Вода й перекус",
          detail: "Випий води. Невеликий перекус, якщо голодний.",
          durationSec: 60,
        },
        {
          id: "5",
          label: "Місток від структури до плану",
          detail:
            "Китайська позиційна дисципліна: назви 2–3 ключові пішакові прориви та поля/фігури, що визначають гармонію в твоєму дебюті.",
          durationSec: 120,
        },
        {
          id: "6",
          label: "Легка тактична розминка",
          detail:
            "3–5 простих задач. Важлива якість, а не кількість.",
          durationSec: 240,
        },
        {
          id: "7",
          label: "Перший хід і дисципліна годинника",
          detail:
            "Уповільнися на критичних ранніх переходах, а не блискай завченими ходами. Перед натисканням годинника перевір шахи, взяття, загрози.",
          durationSec: 60,
        },
        {
          id: "8",
          label: "Візуалізація перших ходів",
          detail:
            "Уяви свій дебют. Спокійно, упевнено, без аналізу.",
          durationSec: 120,
        },
      ],
    },
  },
  prepareModules: {
    t24: {
      breadcrumb: "За 24 години",
      kicker: "Відпочинок і стоп навчанню",
      title: "За 24 години та ніч перед туром",
      lead: "Захисти робочу пам'ять і прибери ранкові перешкоди. Ніч перед туром — для відпочинку й логістики, а не для зубріння.",
      sections: [
        {
          title: "Жорсткий стоп навчанню",
          items: [
            "Припини важке запам'ятовування дебютів і аналіз рушієм за 2–3 години до сну, щоб захистити робочу пам'ять.",
            "Якщо все ж хочеш освіжити — обмежся легкими модельними партіями або нотатками про структури на 10–15 хвилин.",
          ],
        },
        {
          title: "Логістика й перевірка речей",
          items: [
            "Підготуй речі для турніру: вода, легкі корисні перекуси, ручка, комфортні шари одягу.",
            "Перевір час у дорозі, місце гри, пари й налаштування годинника ще звечора.",
            "Прибери ранкові перешкоди, щоб тіло й розум залишалися спокійними.",
          ],
        },
        {
          title: "Захист сну",
          items: [
            "Пріоритет — стабільний час сну, а не пізня підготовка.",
            "Приглуши екрани за 60 хвилин до сну. Тримай кімнату прохолодною й темною.",
            "Втомлений мозок рахує гірше й швидше зривається — сон є частиною дебютної підготовки.",
          ],
        },
      ],
      note: "Відпочинок — це підготовка. Свіжий розум із трьома чіткими ідеями кращий за втомлений розум із тридцятьма зазубреними лініями.",
      ctaLabel: "Відкрити рутину T-60",
      ctaHref: "/prepare",
    },
    opening: {
      breadcrumb: "Дебютний якір",
      kicker: "Легке пригадування, без зубріння",
      title: "Дебютний якір і структура",
      lead: "Збудуй упевненість і знайомість без тривоги.",
      sections: [
        {
          title: "Мета",
          items: [
            "Відчувати себе як удома у своїх дебютах без крихких, надглибоких комп'ютерних ліній.",
            "Прийти за дошку з планами, а не зі сценарієм заучування.",
          ],
        },
        {
          title: "Метод",
          items: [
            "Переглянь типові пішакові структури, модельні партії та ключові плани мітельшпілю.",
            "Запитай: які 2–3 ключові пішакові прориви в очікуваних структурах?",
            "Запитай: які поля й фігури визначають гармонію в моєму дебюті?",
            "Зупинися, поки ще відчувається легко. Не перетворюй пригадування на зубріння.",
          ],
        },
      ],
      note: "Китайська позиційна дисципліна: загальна гармонія, координація фігур і стратегічна ясність, а не пошук ізольованих ходів.",
      ctaLabel: "Почати рутину T-60",
      ctaHref: "/prepare",
    },
    tilt: {
      breadcrumb: "Скидання тильту",
      kicker: "У грі та між турами",
      title: "Скидання тильту й зевків",
      lead: "Структуроване скидання після помилки чи болісної поразки. Прийми поточну позицію як нову задачу.",
      sections: [
        {
          title: "Стоп — Дихання — Прийняття",
          items: [
            "Зроби одну повільну паузу-видих після помилки чи болісної поразки.",
            "Прийми поточну позицію як нову задачу, а не намагайся відчайдушно «відіграти» втрачений рейтинг чи перевагу.",
            "Не починай форсовану спекулятивну атаку лише щоб покарати себе чи суперника.",
          ],
        },
        {
          title: "Емоційна нейтральність",
          items: [
            "Відділи самооцінку від результату окремої партії.",
            "Подумки назви емоцію: на емоціях, тривога, втома, спустошеність.",
            "Повернися до дошки: шахи, взяття, загрози. Один хід за раз.",
          ],
        },
        {
          title: "Співчуття до себе (Ахімса)",
          items: [
            "Пообіцяй не картати себе, якщо зробиш неточність під час партії.",
            "Стався до помилок як до об'єктивних задач на дошці, а не особистих провалів.",
          ],
        },
        {
          title: "Відпускання результату",
          items: [
            "Натхненно Апаріграхою (неприв'язаністю) та Карма-йогою (фокус на якості дії, а не на результаті).",
            "Свідомо відпусти прив'язаність до зміни рейтингу, турнірних місць чи попередніх турів.",
          ],
        },
      ],
      note: "Ти — не свій останній хід. Наступна позиція — нова задача.",
      ctaLabel: "Відкрити перезапуск між турами",
      ctaHref: "/reset",
    },
    postRound: {
      breadcrumb: "Після туру",
      kicker: "Рутина охолодження · 10–15 хв",
      title: "Післяігрова декомпресія",
      lead: "10–15 хвилин охолодження після завершення партії — перед перевірками рушієм, особливо в багатотурові дні.",
      sections: [
        {
          title: "1. Відійди (5 хв)",
          items: [
            "Вийди надвір або відійди від ігрової зали.",
            "Без шахових розмов, без рушія, без негайного розбору.",
          ],
        },
        {
          title: "2. Вода й перекус (2 хв)",
          items: [
            "Випий води. З'їж легкий перекус.",
            "Перевір поставу й зроби кілька повільних вдихів.",
          ],
        },
        {
          title: "3. Об'єктивні нотатки (3–5 хв)",
          items: [
            "Запиши 2–3 короткі об'єктивні враження: тайм-менеджмент, емоційні моменти, критичні позиції.",
            "Запиши одне, що залишаєш позаду з цього туру.",
            "Лише після цього, і лише якщо спокійно, відкривай рушій.",
          ],
        },
        {
          title: "4. Виріши наступний крок",
          items: [
            "Відпочинь, поїж, ще раз пройдися перед наступним туром.",
            "Якщо день багатотуровий — бережи енергію, а не додатковий аналіз.",
          ],
        },
      ],
      note: "Спочатку щоденник, потім рушій. Аналіз на гарячих емоціях підсилює тильт.",
      ctaLabel: "Відкрити щоденник",
      ctaHref: "/journal",
    },
  },
  traditions: {
    selectLabel: "Обери традицію",
    philosophyLabel: "Філософія",
    practiceLabel: "Практика",
    applicationLabel: "Практичне застосування",
    items: [
      {
        id: "indian",
        name: "Індійська",
        philosophy:
          "Йога-асани, пранаяма (регуляція дихання), медитація усвідомленості й неприв'язаність до результату.",
        practice:
          "М'яка мобільність хребта й стегон, повільне носове дихання, увага до теперішнього моменту.",
        application:
          "Модуль розуму й дихання: 3–5 хвилин дихальних і увагових вправ, щоб знизити передігровий кортизол і емоційний тильт.",
      },
      {
        id: "soviet",
        name: "Радянська / російська",
        philosophy:
          "Структурований денний режим, прогулянки й спорт на повітрі, сувора дебютна гігієна та дисциплінований післяігровий аналіз.",
        practice:
          "Режим, фізична форма, захист сну, об'єктивна категоризація помилок.",
        application:
          "Чекліст турнірного режиму: сон, рух на повітрі, ранній стоп важкому зубрінню дебютів і об'єктивний розбір.",
      },
      {
        id: "chinese",
        name: "Китайська",
        philosophy:
          "Структурний баланс, координація фігур, терпіння в тихих позиціях і колективна аналітична дисципліна.",
        practice:
          "Визначай пішакові дисбаланси, слабкі поля й довгострокові плани, а не лише форсовану тактику.",
        application:
          "Розминка структури й балансу: запитання про ключові пішакові прориви та поля, що визначають гармонію в дебюті.",
      },
      {
        id: "international",
        name: "Міжнародна / сучасні гросмейстери",
        philosophy:
          "Тривимірна візуалізація дошки, сенсорні й екранні межі, швидкі протоколи емоційного скидання.",
        practice:
          "Цифровий захід сонця, перехід до фізичної дошки, структуроване скидання після зевків.",
        application:
          "Цифровий захід сонця й перехід до дошки: прибери екрани перед туром, перейди до фізичної дошки для OTB і застосуй структуроване скидання після помилок.",
      },
    ],
  },
  methods: {
    traditionsKicker: "Крос-культурні традиції",
    traditionsTitle: "Як готуються різні шахові культури",
    traditionsLead:
      "Індійське дихання й неприв'язаність, радянський режим і фізична база, китайська структура й гармонія, сенсорні межі сучасних гросмейстерів — порівняй у випадаючому списку.",
  },
};

for (const [file, additions] of [
  ["en.json", enAdditions],
  ["uk.json", ukAdditions],
]) {
  const filePath = path.join(messagesDir, file);
  const current = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const merged = deepMerge(current, additions);
  fs.writeFileSync(filePath, JSON.stringify(merged, null, 2) + "\n");
  console.log(`Updated ${filePath}`);
}

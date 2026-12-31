const harvestHistory = [
  {
    "version": "0.1.3",
    "date": "2026-12-31",
    "en": {
      "title": "Standard weapons restored, bot crash fixed",
      "notes": [
        "Fixed a crash to desktop at the start of an Operation with an Assault bot in the squad.",
        "Fixed reloading for every class with bolt pistols, the Neo-Volkite Pistol, bolt rifles, bolt carbines, the Bolt Sniper Rifle and the Melta Rifle. The marine no longer folds in half while reloading.",
        "The standard Power Fist works as in the base game again on Assault and Bulwark, with its own attacks, combo order, damage, perks and aiming pose. On Assault it also has its original model back.",
        "Hovering with X and the modified Commitment perk now need the Last Harvest gauntlets. With any other melee weapon, Assault has the standard Jump Pack and perk. Ordinary weapons no longer trigger Last Harvest jet flames or blood on the left hand.",
        "Other classes once again raise the gun towards the target before firing. If you hold aim through a Gun Strike, aiming resumes after it. With other weapons, the standard camera is back after melee attacks, during strikes from camouflage and near walls.",
        "With other weapons, perfect block charges expire after 35 seconds again. Charges on the Last Harvest gauntlets still do not expire. Enemies can start a grab during a dodge again, whatever weapon you carry.",
        "Restored the kneeling emote, two Bulwark expressions in Photo Mode and the original Assault armour model. Removed eight stray gauntlets from the Bulwark armour options. The Raven Guard Champion set no longer shows eight power fists at once, but the Last Harvest fists are not visible with it.",
        "Last Harvest strikes, damage, hover and perk effects are unchanged. Commitment shows its standard description again. With the gauntlets, a dash kill on a Majoris or stronger enemy still restores a charge, once every 10 seconds."
      ]
    },
    "ru": {
      "title": "Обычное оружие восстановлено, вылет с ботом исправлен",
      "notes": [
        "Исправлен вылет в начале операции с ботом-штурмовиком в отряде.",
        "Исправлена перезарядка у всех классов: болт-пистолеты, неоволкитный пистолет, болт-винтовки, болт-карабины, снайперская болт-винтовка и мельта-винтовка. Боец больше не складывается пополам.",
        "Обычный силовой кулак у штурмовика и бастиона снова работает как в игре без мода. Вернулись его удары, порядок серии, урон, перки и поза прицеливания, а у штурмовика и исходная модель.",
        "Парение на X и изменённый перк «Преданность» теперь работают только с перчатками Last Harvest. С другим оружием ближнего боя ранец и перк обычные, а удары не вызывают пламя ранца и кровь на левой руке.",
        "Остальные классы снова наводят ствол на цель перед выстрелом. Если держать кнопку прицеливания, прицел возвращается после карательного выстрела. С другим оружием камера снова обычная после ударов, при ударе из маскировки и у стен.",
        "С другим оружием заряд за идеальный блок снова сгорает через 35 секунд. Заряды перчаток Last Harvest не сгорают. С любым оружием враги снова могут начать захват во время уклонения.",
        "Восстановлены жест преклонения колена, два выражения лица бастиона в фоторежиме и исходная модель брони штурмовика. Из брони бастиона убраны восемь лишних перчаток. У комплекта чемпиона Гвардии Ворона больше нет восьми кулаков сразу, но кулаки Last Harvest с ним не видны.",
        "Удары, урон, парение и действие перков Last Harvest не изменились. У «Преданности» снова стандартное описание. С перчатками убийство рывком врага уровня Majoris и выше по-прежнему возвращает заряд, раз в 10 секунд."
      ]
    }
  },
  {
    "version": "0.1.2",
    "date": "2026-12-28",
    "en": {
      "title": "Armour, adrenaline and Power Waves",
      "notes": [
        "Shoulder pads no longer block the crosshair when aiming. Jump pack glare is reduced throughout hover.",
        "Self-Charging now grants adrenaline quietly. Perfect blocks retain their sound. Charges no longer expire after 35 seconds. Fixed the remaining charge and HUD count when a gain overlaps a spend.",
        "On the ground, spending adrenaline on a light, sprint or dodge attack restores half an Armour Segment on hit, even with Second Wave.",
        "While hovering, each Power Wave fired with RMB restores half a segment, even on a miss. No extra reward for hitting a crowd or separate 8-second wait. Wave Armour now opens the path to Second Wave. Fire the second wave within 2 seconds at no extra charge.",
        "Circle of Execution now knocks enemies back within 15 m, up from 7 m, deals 100 base electrical damage per enemy and restores half a segment once per activation. The 10-second cooldown stays. A tall electric ring bursts out immediately with a heavy thump and crackle in place of the block chime.",
        "Ground Shake now reaches 10 m instead of 15 m and deals +35% damage instead of +50%. It and the final slam after three light attacks (15 m) share the new electric ring and keep their original sounds."
      ]
    },
    "ru": {
      "title": "Броня, адреналин и силовые волны",
      "notes": [
        "Наплечники больше не перекрывают прицел. Приглушили засветку от ранца во время парения в любых помещениях и на открытом воздухе.",
        "Пассивная выдача адреналина от «Самозаряда» теперь тихая. Звук идеального блока сохранён. Заряды больше не сгорают через 35 секунд. Исправили остаток и счётчик при одновременном получении и расходе заряда.",
        "На земле лёгкий удар, удар с разбега или после уклонения с расходом адреналина восстанавливает полделения брони при попадании, даже со «Второй волной».",
        "В парении каждая выпущенная по ПКМ силовая волна возвращает полделения даже при промахе. Количество целей не влияет на награду. Отдельного отката в 8 секунд больше нет. «Броня от волны» открывает путь ко «Второй волне». Выпустите её в течение 2 секунд без дополнительного расхода заряда.",
        "«Круг казни» после добивания отбрасывает врагов в радиусе 15 м вместо 7 м, наносит каждому 100 базового электрического урона и возвращает полделения за срабатывание. Откат остался 10 секунд. Высокое электрическое кольцо расходится сразу. Вместо звона блока слышны тяжёлый удар и треск разряда.",
        "«Дрожь земли» теперь действует в радиусе 10 м вместо 15 м. Бонус к урону снижен с +50% до +35%. То же электрическое кольцо появляется на «Дрожи земли» и в финале суперудара после трёх лёгких атак (15 м). Звуки обоих ударов сохранены."
      ]
    }
  },
  {
    "version": "0.1.1",
    "date": "2026-12-27",
    "en": {
      "title": "Hotfix for missing weapons and aiming",
      "notes": [
        "Fixed missing twin power fists and wrist bolters with shared right gauntlet armour, including Iron Hands Champion.",
        "Fixed the one-handed pose when aiming during an idle animation."
      ]
    },
    "ru": {
      "title": "Хотфикс видимости оружия и прицеливания",
      "notes": [
        "Оба силовых кулака и наручные болтеры теперь видны с общей бронёй правой перчатки, в том числе в облике чемпиона Железных Рук.",
        "Штурмовик больше не переходит в одноручную стойку, если начать целиться во время анимации покоя."
      ]
    }
  },
  {
    "version": "0.1.0",
    "date": "2026-12-27",
    "en": {
      "title": "First release",
      "notes": [
        "Assault gained twin power fists, wrist-mounted storm bolters and 28 perks.",
        "The prototype supports solo Operations without bots, using a keyboard and mouse."
      ]
    },
    "ru": {
      "title": "Первый выпуск",
      "notes": [
        "Штурмовик получил два силовых кулака, наручные штормовые болтеры и 28 перков.",
        "Прототип рассчитан на одиночные операции без ботов с управлением клавиатурой и мышью."
      ]
    }
  }
];

const harvestTrees = [
 {
  "builds": [
   {
    "bolterKey": "key_ranged",
    "fistKey": "key_ranged",
    "bolterPath": [
     "cold_dodge",
     "chase_strike",
     "third_jet",
     "dodge_armor",
     "hard_target",
     "payback",
     "key_ranged"
    ],
    "fistPath": [
     "self_charge",
     "step_back",
     "wave_armor",
     "twin_wave",
     "cool_charge",
     "on_edge",
     "key_ranged"
    ],
    "name": "Небесный стрелок",
    "play": "Стреляйте короткими очередями в парении. Точный уворот остудит болтеры и вернёт броню и патроны. Если вас окружат, выпустите две волны подряд."
   },
   {
    "bolterKey": "key_ranged",
    "fistKey": "key_melee",
    "bolterPath": [
     "cold_dodge",
     "chase_strike",
     "third_jet",
     "dodge_armor",
     "hard_target",
     "payback",
     "key_ranged"
    ],
    "fistPath": [
     "double_block",
     "gun_charge",
     "living_wall",
     "ground_deal",
     "force_shield",
     "after_blast",
     "key_melee"
    ],
    "name": "Летучая крепость",
    "play": "Карательный выстрел возвращает патроны и даёт заряд кулака. Держите в запасе три заряда для защиты, а лишние тратьте на отбрасывание врагов на 15 м."
   },
   {
    "bolterKey": "key_melee",
    "fistKey": "key_ranged",
    "bolterPath": [
     "dash_cool",
     "fire_to_pack",
     "dash_refund",
     "fast_comet",
     "kill_circle",
     "pierce_burst",
     "key_melee"
    ],
    "fistPath": [
     "double_block",
     "gun_charge",
     "living_wall",
     "wave_armor",
     "cool_charge",
     "on_edge",
     "key_ranged"
    ],
    "name": "Налётчик",
    "play": "Откройте огонь, затем ударьте из рывка. Болтеры сразу остынут, и можно будет стрелять в упор. Переход на «Скорострел» закрывает «Дрожь земли» и «Вторую волну»."
   },
   {
    "bolterKey": "key_melee",
    "fistKey": "key_melee",
    "bolterPath": [
     "dash_cool",
     "fire_to_pack",
     "dash_refund",
     "fast_comet",
     "kill_circle",
     "pierce_burst",
     "key_melee"
    ],
    "fistPath": [
     "double_block",
     "gun_charge",
     "living_wall",
     "ground_deal",
     "force_shield",
     "after_blast",
     "key_melee"
    ],
    "name": "Живой таран",
    "play": "Начните с «Кометы». Идеальный блок даст два заряда кулака. Отбросьте врагов на 15 м и догоните их рывком. Казнь вернёт заряд ранца."
   }
  ],
  "bolter": [
   {
    "id": "cold_dodge",
    "tier": "COMMON",
    "col": 1,
    "row": "top",
    "size": "fork",
    "kind": "ranged",
    "blocks": [
     "dash_cool"
    ],
    "unlocks": [
     "chase_strike"
    ],
    "deal": false,
    "name": "Холодный уворот",
    "effect": "Идеальный уворот полностью остужает болтеры. Раз в 15 с.",
    "why": "Стреляешь почти до предела, ждёшь чужого удара, точно уходишь и сразу стреляешь дальше.",
    "en": {
     "name": "Cold Dodge",
     "effect": "A perfectly timed Dodge completely cools the bolters. Cooldown is 15 seconds."
    }
   },
   {
    "id": "dash_cool",
    "tier": "COMMON",
    "col": 1,
    "row": "bottom",
    "size": "fork",
    "kind": "melee",
    "blocks": [
     "cold_dodge"
    ],
    "unlocks": [
     "fire_to_pack"
    ],
    "deal": false,
    "name": "Холодный рывок",
    "effect": "Удар из рывка ранца по врагу полностью остужает болтеры. Раз в 10 с.",
    "why": "Перегрелся: не ждёшь, а влетаешь во врага и стреляешь в упор.",
    "en": {
     "name": "Cold Dash",
     "effect": "Hitting an enemy with a Jump Pack Dash Attack completely cools the bolters. Cooldown is 10 seconds."
    }
   },
   {
    "id": "chase_strike",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "top",
    "size": "small",
    "kind": "melee",
    "blocks": [],
    "unlocks": [
     "dodge_armor"
    ],
    "deal": false,
    "name": "Удар и очередь",
    "effect": "После попадания с разбега, из уворота или силовой волной болтеры 4 с нагреваются вдвое медленнее. Раз в 10 с.",
    "why": "Зажали: уворот, один удар и длинная очередь вместо бегства.",
    "en": {
     "name": "Strike and Burst",
     "effect": "After you hit an enemy with a melee attack out of a sprint or a Dodge, or with the Power Wave while hovering, the bolters generate 50 % less Heat for 4 seconds. Cooldown is 10 seconds."
    }
   },
   {
    "id": "fire_to_pack",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "bottom",
    "size": "small",
    "kind": "ranged",
    "blocks": [],
    "unlocks": [
     "dash_refund"
    ],
    "deal": false,
    "name": "Огонь на подзарядку",
    "effect": "Убийство из болтеров добавляет 5 % одного заряда ранца, не чаще раза в 2 с.",
    "why": "Между рывками стреляешь по мелочи: это приближает следующий рывок.",
    "en": {
     "name": "Fuelled by Fire",
     "effect": "A bolter kill restores 5 % of one Jump Pack Charge. Cooldown is 2 seconds."
    }
   },
   {
    "id": "third_jet",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_top",
    "size": "fork",
    "kind": "ranged",
    "blocks": [
     "dash_refund"
    ],
    "unlocks": [],
    "deal": true,
    "name": "Третий уворот",
    "effect": "В парении три уворота на ранце вместо двух.",
    "why": "Три уворота подряд прямо в воздухе, потом ждёшь дольше.",
    "price": "каждый возвращается за 4,5 с вместо 3.",
    "en": {
     "name": "Third Dodge",
     "effect": "While hovering, you have three Jump Pack Dodges instead of two.",
     "price": "each one recharges in 4.5 seconds instead of 3."
    }
   },
   {
    "id": "dodge_armor",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "top",
    "size": "fork",
    "kind": "both",
    "blocks": [
     "fast_comet"
    ],
    "unlocks": [
     "third_jet",
     "hard_target",
     "dash_refund"
    ],
    "deal": false,
    "name": "Броня за точность",
    "effect": "Идеальный уворот возвращает половину деления брони. Раз в 5 с.",
    "why": "Чинишь броню уворотами, на земле и в воздухе, и не ищешь, кого казнить.",
    "en": {
     "name": "Reward for Precision",
     "effect": "A perfectly timed Dodge restores half an Armour Segment. Cooldown is 5 seconds."
    }
   },
   {
    "id": "dash_refund",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "bottom",
    "size": "fork",
    "kind": "melee",
    "blocks": [
     "third_jet"
    ],
    "unlocks": [
     "kill_circle",
     "fast_comet",
     "dodge_armor"
    ],
    "deal": false,
    "name": "Рывок в цель",
    "effect": "Попадание ударом из рывка возвращает половину заряда ранца. Раз в 15 с.",
    "why": "Рывок заканчиваешь ударом, а не посадкой рядом. Следующий будет раньше.",
    "en": {
     "name": "On Target",
     "effect": "Hitting an enemy with a Jump Pack Dash Attack restores half of a Jump Pack Charge. Cooldown is 15 seconds."
    }
   },
   {
    "id": "fast_comet",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_bottom",
    "size": "fork",
    "kind": "melee",
    "blocks": [
     "dodge_armor"
    ],
    "unlocks": [],
    "deal": false,
    "name": "Быстрая комета",
    "effect": "«Комета» набирает полную силу вдвое быстрее, а на полной силе бьёт на 20 % сильнее.",
    "why": "Открываешь бой «Кометой» в толпу и не висишь под огнём, пока она набирает силу.",
    "en": {
     "name": "Swift Comet",
     "effect": "Ground Pound reaches full power twice as fast. A fully prepared Ground Pound deals 20 % more Damage."
    }
   },
   {
    "id": "hard_target",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "top",
    "size": "fork",
    "kind": "ranged",
    "blocks": [
     "kill_circle"
    ],
    "unlocks": [
     "payback"
    ],
    "deal": false,
    "name": "Трудная цель",
    "effect": "В парении урон от вражеского огня снижается на 20 %.",
    "why": "Висишь напротив стрелков и перестреливаешь их, а не прячешься.",
    "en": {
     "name": "Hard Target",
     "effect": "While hovering, you take 20 % less Ranged Damage."
    }
   },
   {
    "id": "kill_circle",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "bottom",
    "size": "fork",
    "kind": "melee",
    "blocks": [
     "hard_target"
    ],
    "unlocks": [
     "pierce_burst"
    ],
    "deal": false,
    "name": "Круг казни",
    "effect": "После казни восстановите полделения брони и отбросьте врагов в радиусе 15 м. Каждый получает 100 базового электрического урона. Перезарядка 10 с.",
    "why": "Казните врага в центре роя. Броня вернётся один раз за волну.",
    "en": {
     "name": "Circle of Execution",
     "effect": "After a Finisher, restore half an Armour Segment and knock back all enemies within 15 metres, dealing 100 damage to each. Cooldown is 10 seconds."
    }
   },
   {
    "id": "payback",
    "tier": "RELIC",
    "col": 5,
    "row": "top",
    "size": "small",
    "kind": "ranged",
    "blocks": [],
    "unlocks": [
     "key_ranged"
    ],
    "deal": false,
    "name": "Карательный запас",
    "effect": "Карательный выстрел возвращает 25 патронов. Раз в 10 с.",
    "why": "На крупном враге патроны кончаются, а мелочи рядом нет: уворачиваешься от него и забираешь патроны по метке.",
    "en": {
     "name": "Punisher's Reserve",
     "effect": "A Gun Strike restores 25 rounds. Cooldown is 10 seconds."
    }
   },
   {
    "id": "pierce_burst",
    "tier": "RELIC",
    "col": 5,
    "row": "bottom",
    "size": "small",
    "kind": "ranged",
    "blocks": [],
    "unlocks": [
     "key_melee"
    ],
    "deal": false,
    "name": "Сквозная очередь",
    "effect": "5 с после рывка ранца болты пробивают врага насквозь и достают стоящего за ним.",
    "why": "Рывком встаёшь так, чтобы толпа выстроилась в линию, и простреливаешь её.",
    "en": {
     "name": "Piercing Burst",
     "effect": "For 5 seconds after a Jump Pack Dash, each shot penetrates 1 additional target."
    }
   },
   {
    "id": "key_ranged",
    "tier": "RELIC",
    "col": 6,
    "row": "top",
    "size": "key",
    "kind": "ranged",
    "blocks": [
     "key_melee"
    ],
    "unlocks": [],
    "deal": false,
    "name": "Призрак-стрелок",
    "effect": "Идеальный уворот возвращает 25 патронов и даёт два заряда кулака раз в 10 с. Убийство мелкого врага из болтера возвращает 4 патрона и компенсирует 10 % нагрева.",
    "why": "За один точный уворот вы получаете ещё около трёх секунд огня и два заряда для силовых волн. Мелкие враги помогают поддерживать огонь.",
    "en": {
     "name": "Ghost Gunner",
     "effect": "A perfectly timed Dodge returns 25 rounds and grants two fist charges. Cooldown is 10 seconds. Killing a Minoris enemy with the bolters returns 4 rounds and offsets 10 % Heat: the bolters do not heat for about 9 shots."
    }
   },
   {
    "id": "key_melee",
    "tier": "RELIC",
    "col": 6,
    "row": "bottom",
    "size": "key",
    "kind": "melee",
    "blocks": [
     "key_ranged"
    ],
    "unlocks": [],
    "deal": false,
    "name": "Штурмовик",
    "effect": "4 заряда ранца вместо 2. Казнь возвращает один заряд ранца, раз в 30 с.",
    "why": "Рывок тратишь на каждую цель, а не бережёшь на побег: влетел, казнил, улетел к следующему.",
    "en": {
     "name": "Assault",
     "effect": "Jump Pack has 4 Charges instead of 2. A Finisher restores 1 Jump Pack Charge. Cooldown is 30 seconds."
    }
   }
  ],
  "fist": [
   {
    "id": "self_charge",
    "tier": "COMMON",
    "col": 1,
    "row": "top",
    "size": "fork",
    "kind": "both",
    "blocks": [
     "double_block"
    ],
    "unlocks": [
     "step_back"
    ],
    "deal": false,
    "name": "Самозаряд",
    "effect": "Пока у вас меньше двух зарядов, каждые 10 с кулак бесшумно получает один заряд. Заряды сохраняются до расхода.",
    "why": "Два заряда можно накопить между боями. Идеальный блок по-прежнему слышен.",
    "en": {
     "name": "Self-Charging",
     "effect": "Every 10 seconds you gain a fist charge while you have fewer than two."
    }
   },
   {
    "id": "double_block",
    "tier": "COMMON",
    "col": 1,
    "row": "bottom",
    "size": "fork",
    "kind": "melee",
    "blocks": [
     "self_charge"
    ],
    "unlocks": [
     "gun_charge"
    ],
    "deal": false,
    "name": "Двойной отпор",
    "effect": "Идеальный блок даёт два заряда кулака вместо одного. Раз в 8 с.",
    "why": "Сам идёшь под удар: один точный блок оплачивает два отталкивания.",
    "en": {
     "name": "Double Rebuff",
     "effect": "A Perfect Block grants two fist charges instead of one. Cooldown is 8 seconds."
    }
   },
   {
    "id": "step_back",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "top",
    "size": "small",
    "kind": "melee",
    "blocks": [],
    "unlocks": [
     "wave_armor"
    ],
    "deal": false,
    "name": "Разрыв дистанции",
    "effect": "После взрыва заряда 4 с скорость бега выше на 25 %.",
    "why": "Зажали: лёгкий удар отбросил толпу, ты отбежал и снова стреляешь издали.",
    "en": {
     "name": "Break Away",
     "effect": "After a charge blast, you move 25 % faster for 4 seconds."
    }
   },
   {
    "id": "gun_charge",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "bottom",
    "size": "small",
    "kind": "ranged",
    "blocks": [],
    "unlocks": [
     "living_wall"
    ],
    "deal": false,
    "name": "Заряд из ствола",
    "effect": "Карательный выстрел даёт заряд кулака. Раз в 8 с.",
    "why": "Не пропускаешь метку: выстрел оплачивает следующее отталкивание. В парении тоже работает.",
    "en": {
     "name": "Charged by Gunfire",
     "effect": "A Gun Strike grants a fist charge. Cooldown is 8 seconds."
    }
   },
   {
    "id": "twin_wave",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_top",
    "size": "fork",
    "kind": "ranged",
    "blocks": [
     "living_wall"
    ],
    "unlocks": [],
    "deal": false,
    "name": "Вторая волна",
    "effect": "В парении выпустите вторую волну в течение 2 с после первой без дополнительной траты заряда. Откат каждой волны 2 с. За каждую получите полделения брони даже при промахе.",
    "why": "Две волны за один заряд восполняют целое деление. На земле броня за попадание сохраняется.",
    "en": {
     "name": "Second Wave",
     "effect": "While hovering, release a second Power Wave within 2 seconds of the first at no extra charge. Each wave has a 2-second cooldown and restores half an Armour Segment even if it misses."
    }
   },
   {
    "id": "wave_armor",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "top",
    "size": "fork",
    "kind": "both",
    "blocks": [
     "ground_deal"
    ],
    "unlocks": [
     "twin_wave",
     "cool_charge",
     "living_wall"
    ],
    "deal": false,
    "name": "Броня от волны",
    "effect": "В парении каждая выпущенная волна возвращает полделения брони даже при промахе. Это базовое свойство. Перк открывает путь ко «Второй волне».",
    "why": "Выберите этот путь для двух волн подряд. Дополнительного начисления за попадание нет.",
    "en": {
     "name": "Wave Armour",
     "effect": "Each Power Wave you release while hovering restores half an Armour Segment, even on a miss. This is a base effect. This node unlocks the path to Second Wave."
    }
   },
   {
    "id": "living_wall",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "bottom",
    "size": "fork",
    "kind": "melee",
    "blocks": [
     "twin_wave"
    ],
    "unlocks": [
     "force_shield",
     "ground_deal",
     "wave_armor"
    ],
    "deal": false,
    "name": "Живая стена",
    "effect": "С тремя и более зарядами кулака штурмовик получает на 20 % меньше урона от ударов. Его нельзя сбить с ног или прервать тяжёлым ударом.",
    "why": "Каждый раз решаешь: потратить заряд или держать запас и стоять стеной.",
    "en": {
     "name": "Living Wall",
     "effect": "While you hold three or more fist charges, you do not lose control upon taking Heavy Hits, cannot be knocked back and take 20 % less Melee Damage."
    }
   },
   {
    "id": "ground_deal",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_bottom",
    "size": "fork",
    "kind": "melee",
    "blocks": [
     "wave_armor"
    ],
    "unlocks": [],
    "deal": true,
    "name": "Дрожь земли",
    "effect": "Зажмите атаку без предварительного лёгкого удара. Штурмовик подпрыгнет и ударит обоими кулаками по земле. Радиус 10 м, урон выше на 35%.",
    "why": "Прыгните в гущу врагов и зацепите их одним ударом.",
    "price": "«Двойного топора» больше нет.",
    "en": {
     "name": "Ground Shake",
     "effect": "Hold the attack button without a Light Attack first: you leap and slam both fists into the ground, hitting all enemies within 10 metres. This strike deals 35 percent more Damage.",
     "price": "Cost: Ground Shake replaces Thrust Jab."
    }
   },
   {
    "id": "cool_charge",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "top",
    "size": "fork",
    "kind": "both",
    "blocks": [
     "force_shield"
    ],
    "unlocks": [
     "on_edge"
    ],
    "deal": false,
    "name": "Холодный заряд",
    "effect": "После взрыва заряда или волны болтеры 5 с нагреваются на 30 % медленнее. Раз в 8 с.",
    "why": "Сначала отбрось, потом дай длинную очередь. Работает и в парении, и на земле.",
    "en": {
     "name": "Cold Charge",
     "effect": "After you spend a fist charge on a blast or a wave, the bolters generate 30 % less Heat for 5 seconds. Cooldown is 8 seconds."
    }
   },
   {
    "id": "force_shield",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "bottom",
    "size": "fork",
    "kind": "melee",
    "blocks": [
     "cool_charge"
    ],
    "unlocks": [
     "after_blast"
    ],
    "deal": false,
    "name": "Силовой щит",
    "effect": "После взрыва заряда 5 с урон от вражеского огня снижается на 25 %.",
    "why": "Тратишь заряд перед броском на стрелков, а не только когда зажали.",
    "en": {
     "name": "Force Shield",
     "effect": "After a charge blast, you take 25 % less Ranged Damage for 5 seconds."
    }
   },
   {
    "id": "on_edge",
    "tier": "RELIC",
    "col": 5,
    "row": "top",
    "size": "small",
    "kind": "ranged",
    "blocks": [],
    "unlocks": [
     "key_ranged"
    ],
    "deal": false,
    "name": "На грани",
    "effect": "Если прекратить огонь при нагреве от 75 % до полного перегрева, болтеры остынут вдвое быстрее. При перегреве бонус пропадает.",
    "why": "Следишь за шкалой и обрываешь очередь в последний миг, а не жмёшь до упора.",
    "en": {
     "name": "On the Edge",
     "effect": "Once Heat passes 75 %, the bolters cool twice as fast until they are cold. If they overheat, the bonus is lost."
    }
   },
   {
    "id": "after_blast",
    "tier": "RELIC",
    "col": 5,
    "row": "bottom",
    "size": "small",
    "kind": "ranged",
    "blocks": [],
    "unlocks": [
     "key_melee"
    ],
    "deal": false,
    "name": "Кучная очередь",
    "effect": "После взрыва заряда 5 с очередь вдвое кучнее, а отдача вдвое слабее.",
    "why": "Отбросил толпу и косишь её от бедра, пока она бежит обратно.",
    "en": {
     "name": "Tight Burst",
     "effect": "For 5 seconds after a charge blast, bolter spread and recoil are halved."
    }
   },
   {
    "id": "key_ranged",
    "tier": "RELIC",
    "col": 6,
    "row": "top",
    "size": "key",
    "kind": "ranged",
    "blocks": [
     "key_melee"
    ],
    "unlocks": [],
    "deal": false,
    "name": "Скорострел",
    "effect": "Скорострельность, точность от бедра и нагрев растут на 50 %. После удара по врагу, силовой волны или казни болтеры 1,5 с остывают втрое быстрее, если не стрелять.",
    "why": "Чередуйте короткие очереди с ударами или казнями, чтобы стволы успевали остыть.",
    "en": {
     "name": "Rapid Fire",
     "effect": "Fire Rate, hip-fire accuracy and Heat all increase by 50 %. A melee hit, a Power Wave hit or the start of a Finisher makes the bolters cool three times faster for 1.5 seconds while you are not firing."
    }
   },
   {
    "id": "key_melee",
    "tier": "RELIC",
    "col": 6,
    "row": "bottom",
    "size": "key",
    "kind": "melee",
    "blocks": [
     "key_ranged"
    ],
    "unlocks": [],
    "deal": false,
    "name": "Бастион",
    "effect": "Взрыв заряда отбрасывает на 15 м вместо 7. Зарядов кулака 6 вместо 4.",
    "why": "Держишь место: копишь заряды и сам решаешь, когда вокруг станет пусто.",
    "en": {
     "name": "Bastion",
     "effect": "A charge blast knocks back all enemies within 15 metres instead of 7. You hold 6 fist charges instead of 4."
    }
   }
  ],
  "key": "live",
  "name": "Текущая схема",
  "idea": "Верхняя дорога ведёт к стрелку, нижняя к бойцу. Дорогу выбираешь первым же перком. В третьем столбце один мост: или берёшь сильный крайний перк своей дороги, или переходишь на чужую.",
  "sacrifice": "Теряешь всю другую дорогу. Три крайних перка это сделки: сильное взамен удобного. Перешёл по мосту: крайний перк своей дороги закрыт."
 },
 {
  "key": "dorogi",
  "name": "Две дороги",
  "idea": "Верхняя дорога ведёт к стрелку, нижняя к бойцу. Дорогу выбираешь первым же перком. В третьем столбце один мост: или берёшь крайний перк своей дороги, или переходишь на чужую.",
  "sacrifice": "Теряешь всю другую дорогу. За переход отдаёшь крайний перк: например, «Вторую волну» или «Дрожь земли».",
  "weak": "Меньше всего свободы: решений мало, перки между развилками берутся сами собой.",
  "builds": [
   {
    "bolterKey": "key_ranged",
    "fistKey": "key_ranged",
    "name": "Небесный стрелок",
    "play": "Висишь в парении и бьёшь короткими очередями. Прижали: две волны в разные стороны, заряд на них появляется сам. Точные увороты остужают болтеры, чинят броню и возвращают магазин.",
    "bolterPath": [
     "cold_dodge",
     "chase_strike",
     "third_dodge",
     "dodge_armor",
     "hard_target",
     "payback",
     "key_ranged"
    ],
    "fistPath": [
     "self_charge",
     "step_back",
     "wave_armor",
     "second_wave",
     "cool_charge",
     "on_edge",
     "key_ranged"
    ]
   },
   {
    "bolterKey": "key_ranged",
    "fistKey": "key_melee",
    "name": "Летучая крепость",
    "play": "Уворот даёт метку, выстрел по ней даёт и патроны, и заряд кулака. Копишь до шести: держишь три и стоишь стеной, лишние тратишь. Подошли вплотную: отбрасываешь на 15 м и стреляешь вдогонку.",
    "bolterPath": [
     "cold_dodge",
     "chase_strike",
     "third_dodge",
     "dodge_armor",
     "hard_target",
     "payback",
     "key_ranged"
    ],
    "fistPath": [
     "double_block",
     "gun_charge",
     "living_wall",
     "ground_shake",
     "force_shield",
     "after_blast",
     "key_melee"
    ]
   },
   {
    "bolterKey": "key_melee",
    "fistKey": "key_ranged",
    "name": "Налётчик",
    "play": "Перегрел болтеры очередью, влетел рывком, ударил: жар сброшен, стреляешь в упор. Кулак здесь идёт через мост: начинаешь с блоков, а приходишь к «Скорострелу», поэтому «Дрожи земли» и «Второй волны» нет.",
    "bolterPath": [
     "dash_cool",
     "fire_to_pack",
     "dash_refund",
     "fast_comet",
     "kill_circle",
     "pierce_burst",
     "key_melee"
    ],
    "fistPath": [
     "double_block",
     "gun_charge",
     "living_wall",
     "wave_armor",
     "cool_charge",
     "on_edge",
     "key_ranged"
    ]
   },
   {
    "bolterKey": "key_melee",
    "fistKey": "key_melee",
    "name": "Живой таран",
    "play": "Падаешь «Кометой» в толпу, блоком берёшь два заряда и раскидываешь всех на 15 м. Пока враги бегут обратно, стреляешь, потом рывком догоняешь крупного. Казнь отбрасывает толпу и возвращает заряд ранца.",
    "bolterPath": [
     "dash_cool",
     "fire_to_pack",
     "dash_refund",
     "fast_comet",
     "kill_circle",
     "pierce_burst",
     "key_melee"
    ],
    "fistPath": [
     "double_block",
     "gun_charge",
     "living_wall",
     "ground_shake",
     "force_shield",
     "after_blast",
     "key_melee"
    ]
   }
  ],
  "bolter": [
   {
    "id": "cold_dodge",
    "tier": "COMMON",
    "col": 1,
    "row": "top",
    "size": "fork",
    "name": "Холодный уворот",
    "kind": "ranged",
    "status": "ready",
    "effect": "Идеальный уворот полностью остужает болтеры. Раз в 15 с.",
    "why": "Стреляешь почти до предела, ждёшь чужого удара, точно уходишь и сразу стреляешь дальше.",
    "blocks": [
     "dash_cool"
    ],
    "unlocks": [
     "chase_strike"
    ]
   },
   {
    "id": "dash_cool",
    "tier": "COMMON",
    "col": 1,
    "row": "bottom",
    "size": "fork",
    "name": "Холодный рывок",
    "kind": "melee",
    "status": "assemble",
    "effect": "Удар из рывка ранца по врагу полностью остужает болтеры. Раз в 10 с.",
    "why": "Перегрелся: не ждёшь, а влетаешь во врага и стреляешь в упор.",
    "blocks": [
     "cold_dodge"
    ],
    "unlocks": [
     "fire_to_pack"
    ]
   },
   {
    "id": "chase_strike",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "top",
    "size": "small",
    "name": "Удар и очередь",
    "kind": "melee",
    "status": "assemble",
    "effect": "Попал ударом с разбега, ударом после уворота или силовой волной: 4 с болтеры греются вдвое слабее. Раз в 10 с.",
    "why": "Зажали: уворот, один удар и длинная очередь вместо бегства.",
    "blocks": [],
    "unlocks": [
     "third_dodge"
    ]
   },
   {
    "id": "fire_to_pack",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "bottom",
    "size": "small",
    "name": "Огонь на подзарядку",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Убийство из болтеров добавляет 5 % одного заряда ранца, не чаще раза в 2 с.",
    "why": "Между рывками стреляешь по мелочи: это приближает следующий рывок.",
    "blocks": [],
    "unlocks": [
     "dash_refund"
    ]
   },
   {
    "id": "dodge_armor",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_top",
    "size": "fork",
    "name": "Броня за точность",
    "kind": "both",
    "status": "assemble",
    "effect": "Идеальный уворот возвращает половину деления брони. Раз в 5 с.",
    "why": "Чинишь броню уворотами, на земле и в воздухе, и не ищешь, кого казнить.",
    "blocks": [
     "dash_refund"
    ],
    "unlocks": []
   },
   {
    "id": "third_dodge",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "top",
    "size": "fork",
    "name": "Третий уворот",
    "kind": "ranged",
    "status": "new",
    "effect": "В парении три уворота на ранце вместо двух. Каждый возвращается за 3 с, как сейчас.",
    "why": "Дольше держишься в воздухе и можешь сделать три уворота подряд, не садясь.",
    "blocks": [
     "fast_comet"
    ],
    "unlocks": [
     "dodge_armor",
     "hard_target",
     "dash_refund"
    ]
   },
   {
    "id": "dash_refund",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "bottom",
    "size": "fork",
    "name": "Рывок в цель",
    "kind": "melee",
    "status": "ready",
    "effect": "Попал ударом из рывка ранца: вернулась половина заряда ранца. Раз в 15 с.",
    "why": "Рывок заканчиваешь ударом, а не посадкой рядом. Следующий будет раньше.",
    "blocks": [
     "dodge_armor"
    ],
    "unlocks": [
     "kill_circle",
     "fast_comet",
     "third_dodge"
    ]
   },
   {
    "id": "fast_comet",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_bottom",
    "size": "fork",
    "name": "Быстрая комета",
    "kind": "melee",
    "status": "ready",
    "effect": "«Комета» набирает полную силу вдвое быстрее.",
    "why": "Открываешь бой «Кометой» в толпу и не висишь под огнём, пока она набирает силу.",
    "blocks": [
     "third_dodge"
    ],
    "unlocks": []
   },
   {
    "id": "hard_target",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "top",
    "size": "fork",
    "name": "Трудная цель",
    "kind": "ranged",
    "status": "assemble",
    "effect": "В парении чужие выстрелы ранят на 20 % слабее.",
    "why": "Висишь напротив стрелков и перестреливаешь их, а не прячешься.",
    "blocks": [
     "kill_circle"
    ],
    "unlocks": [
     "payback"
    ]
   },
   {
    "id": "kill_circle",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "bottom",
    "size": "fork",
    "name": "Круг казни",
    "kind": "melee",
    "status": "assemble",
    "effect": "Конец казни отбрасывает всех вокруг на 7 м. Раз в 10 с.",
    "why": "Казнишь в самой гуще: после казни вокруг пусто.",
    "blocks": [
     "hard_target"
    ],
    "unlocks": [
     "pierce_burst"
    ]
   },
   {
    "id": "payback",
    "tier": "RELIC",
    "col": 5,
    "row": "top",
    "size": "small",
    "name": "Карательный запас",
    "kind": "ranged",
    "status": "ready",
    "effect": "Карательный выстрел возвращает 20 патронов. Раз в 10 с.",
    "why": "На крупном враге патроны кончаются, а мелочи рядом нет: уворачиваешься от него и забираешь патроны по метке.",
    "blocks": [],
    "unlocks": [
     "key_ranged"
    ]
   },
   {
    "id": "pierce_burst",
    "tier": "RELIC",
    "col": 5,
    "row": "bottom",
    "size": "small",
    "name": "Сквозная очередь",
    "kind": "ranged",
    "status": "assemble",
    "effect": "5 с после рывка ранца болты пробивают врага насквозь и достают стоящего за ним.",
    "why": "Рывком встаёшь так, чтобы толпа выстроилась в линию, и простреливаешь её.",
    "blocks": [],
    "unlocks": [
     "key_melee"
    ]
   },
   {
    "id": "key_ranged",
    "tier": "RELIC",
    "col": 6,
    "row": "top",
    "size": "key",
    "name": "Призрак-стрелок",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Три идеальных уворота подряд, между соседними не больше 3 с, дают полный магазин. Раз в 30 с. Мелочь, убитая из болтера, не тратит патроны и почти сразу откатывает перегрев.",
    "why": "Живёшь уворотами. В толпе мелочи огонь не кончается, на крупных врагах патроны надо считать.",
    "blocks": [
     "key_melee"
    ],
    "unlocks": []
   },
   {
    "id": "key_melee",
    "tier": "RELIC",
    "col": 6,
    "row": "bottom",
    "size": "key",
    "name": "Штурмовик",
    "kind": "melee",
    "status": "assemble",
    "effect": "4 заряда ранца вместо 2. Казнь возвращает один заряд ранца, раз в 30 с.",
    "why": "Рывок тратишь на каждую цель, а не бережёшь на побег: влетел, казнил, улетел к следующему.",
    "blocks": [
     "key_ranged"
    ],
    "unlocks": []
   }
  ],
  "bolterAsks": {},
  "fist": [
   {
    "id": "self_charge",
    "tier": "COMMON",
    "col": 1,
    "row": "top",
    "size": "fork",
    "name": "Самозаряд",
    "kind": "both",
    "status": "assemble",
    "effect": "Раз в 10 с сам появляется заряд кулака, пока их меньше двух.",
    "why": "На волну или отталкивание почти всегда есть заряд. Больше двух копишь блоком.",
    "blocks": [
     "double_block"
    ],
    "unlocks": [
     "step_back"
    ]
   },
   {
    "id": "double_block",
    "tier": "COMMON",
    "col": 1,
    "row": "bottom",
    "size": "fork",
    "name": "Двойной отпор",
    "kind": "melee",
    "status": "assemble",
    "effect": "Идеальный блок даёт два заряда кулака вместо одного. Раз в 8 с.",
    "why": "Сам идёшь под удар: один точный блок оплачивает два отталкивания.",
    "blocks": [
     "self_charge"
    ],
    "unlocks": [
     "gun_charge"
    ]
   },
   {
    "id": "step_back",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "top",
    "size": "small",
    "name": "Разрыв дистанции",
    "kind": "melee",
    "status": "assemble",
    "effect": "После взрыва заряда 4 с бежишь на 25 % быстрее.",
    "why": "Зажали: лёгкий удар отбросил толпу, ты отбежал и снова стреляешь издали.",
    "blocks": [],
    "unlocks": [
     "wave_armor"
    ]
   },
   {
    "id": "gun_charge",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "bottom",
    "size": "small",
    "name": "Заряд из ствола",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Карательный выстрел даёт заряд кулака. Раз в 8 с.",
    "why": "Не пропускаешь метку: выстрел оплачивает следующее отталкивание. В парении тоже работает.",
    "blocks": [],
    "unlocks": [
     "living_wall"
    ]
   },
   {
    "id": "second_wave",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_top",
    "size": "fork",
    "name": "Вторая волна",
    "kind": "both",
    "status": "new",
    "effect": "В парении две силовые волны вместо одной, у каждой своя перезарядка 2 с. Вторая, если бить её в течение 3 с после первой, не тратит заряд кулака.",
    "why": "Окружили в воздухе: одна волна вперёд, вторая сразу назад.",
    "blocks": [
     "living_wall"
    ],
    "unlocks": []
   },
   {
    "id": "wave_armor",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "top",
    "size": "fork",
    "name": "Броня от волны",
    "kind": "both",
    "status": "assemble",
    "effect": "Силовая волна, задевшая врага, возвращает половину деления брони. Раз в 8 с.",
    "why": "Чинишь броню в воздухе и не садишься ради удара.",
    "blocks": [
     "ground_shake"
    ],
    "unlocks": [
     "second_wave",
     "cool_charge",
     "living_wall"
    ]
   },
   {
    "id": "living_wall",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "bottom",
    "size": "fork",
    "name": "Живая стена",
    "kind": "melee",
    "status": "assemble",
    "effect": "Пока зарядов кулака три и больше, тебя не сбить с ног, а удары врагов бьют на 20 % слабее.",
    "why": "Каждый раз решаешь: потратить заряд или держать запас и стоять стеной.",
    "blocks": [
     "second_wave"
    ],
    "unlocks": [
     "force_shield",
     "ground_shake",
     "wave_armor"
    ]
   },
   {
    "id": "ground_shake",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_bottom",
    "size": "fork",
    "name": "Дрожь земли",
    "kind": "melee",
    "status": "ready",
    "effect": "Вместо «Двойного топора» прыжок и удар двумя кулаками в пол. Достаёт всех вокруг, а не только впереди.",
    "why": "Окружили: удерживаешь кнопку и расчищаешь круг сразу, без серии и без заряда.",
    "blocks": [
     "wave_armor"
    ],
    "unlocks": []
   },
   {
    "id": "cool_charge",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "top",
    "size": "fork",
    "name": "Холодный заряд",
    "kind": "both",
    "status": "assemble",
    "effect": "Потратил заряд кулака на взрыв или волну: 5 с болтеры греются на 30 % слабее. Раз в 8 с.",
    "why": "Сначала отбрось, потом дай длинную очередь. Работает и в парении, и на земле.",
    "blocks": [
     "force_shield"
    ],
    "unlocks": [
     "on_edge"
    ]
   },
   {
    "id": "force_shield",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "bottom",
    "size": "fork",
    "name": "Силовой щит",
    "kind": "melee",
    "status": "assemble",
    "effect": "После взрыва заряда 5 с чужие выстрелы ранят на 25 % слабее.",
    "why": "Тратишь заряд перед броском на стрелков, а не только когда зажали.",
    "blocks": [
     "cool_charge"
    ],
    "unlocks": [
     "after_blast"
    ]
   },
   {
    "id": "on_edge",
    "tier": "RELIC",
    "col": 5,
    "row": "top",
    "size": "small",
    "name": "На грани",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Отпустил огонь между 75 и 100 % перегрева: болтеры остывают вдвое быстрее. Перегрелся: прибавки нет.",
    "why": "Следишь за шкалой и обрываешь очередь в последний миг, а не жмёшь до упора.",
    "blocks": [],
    "unlocks": [
     "key_ranged"
    ]
   },
   {
    "id": "after_blast",
    "tier": "RELIC",
    "col": 5,
    "row": "bottom",
    "size": "small",
    "name": "Кучная очередь",
    "kind": "ranged",
    "status": "assemble",
    "effect": "После взрыва заряда 5 с очередь вдвое кучнее, а отдача вдвое слабее.",
    "why": "Отбросил толпу и косишь её от бедра, пока она бежит обратно.",
    "blocks": [],
    "unlocks": [
     "key_melee"
    ]
   },
   {
    "id": "key_ranged",
    "tier": "RELIC",
    "col": 6,
    "row": "top",
    "size": "key",
    "name": "Скорострел",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Скорострельность +50 %, точность от бедра +50 %, перегрев +50 %. Удары, силовая волна и казни сбрасывают часть перегрева.",
    "why": "Короткие яростные очереди, а между ними удар или казнь, чтобы сбить жар.",
    "blocks": [
     "key_melee"
    ],
    "unlocks": []
   },
   {
    "id": "key_melee",
    "tier": "RELIC",
    "col": 6,
    "row": "bottom",
    "size": "key",
    "name": "Бастион",
    "kind": "melee",
    "status": "assemble",
    "effect": "Взрыв заряда отбрасывает на 15 м вместо 7. Зарядов кулака 6 вместо 4.",
    "why": "Держишь место: копишь заряды и сам решаешь, когда вокруг станет пусто.",
    "blocks": [
     "key_ranged"
    ],
    "unlocks": []
   }
  ],
  "fistAsks": {}
 },
 {
  "key": "perekrestki",
  "name": "Перекрёстки",
  "idea": "Дорог нет. Каждая развилка задаёт один вопрос боя и даёт два ответа: стрельбой или кулаком. Между развилками мелкие перки с мостом, их можно взять оба и на следующей развилке выбрать любую сторону.",
  "sacrifice": "На каждой развилке теряешь второй ответ. Поменять стиль можно до самого конца, поэтому каждая потеря небольшая.",
  "weak": "Дерево не ведёт за руку и стиль виден хуже. Работает сразу десять перков в каждом дереве, это самый щедрый вариант.",
  "builds": [
   {
    "bolterKey": "key_ranged",
    "fistKey": "key_ranged",
    "name": "Небесный стрелок",
    "play": "Идеальный уворот остужает болтеры и даёт заряд кулака на волну. Две волны расчищают место, дальше огонь насквозь. Садишься ради одного «Двойного топора» и снова вверх.",
    "bolterPath": [
     "cold_dodge",
     "steady_grip",
     "keen_sense",
     "third_dodge",
     "hover_thrust",
     "dash_refund",
     "payback",
     "steady_fire",
     "hard_landing",
     "key_ranged"
    ],
    "fistPath": [
     "axe_burst",
     "wave_armor",
     "sure_block",
     "dodge_charge",
     "shot_armor",
     "iron_windup",
     "second_wave",
     "pierce",
     "chase",
     "key_ranged"
    ]
   },
   {
    "bolterKey": "key_ranged",
    "fistKey": "key_melee",
    "name": "Летучая крепость",
    "play": "Копишь до шести зарядов блоком и уворотами, раскидываешь толпу на 15 м и 5 с стреляешь по отлетевшим насквозь. Потом взлетаешь: три уворота подряд наполняют магазин.",
    "bolterPath": [
     "cold_dodge",
     "steady_grip",
     "keen_sense",
     "third_dodge",
     "hover_thrust",
     "dash_refund",
     "kill_feed",
     "steady_fire",
     "hard_landing",
     "key_ranged"
    ],
    "fistPath": [
     "ground_shake",
     "wave_armor",
     "sure_block",
     "dodge_charge",
     "shot_armor",
     "iron_windup",
     "exit_blast",
     "pierce",
     "chase",
     "key_melee"
    ]
   },
   {
    "bolterKey": "key_melee",
    "fistKey": "key_ranged",
    "name": "Налётчик",
    "play": "Быстро перегреваешь болтеры и первым же ударом остужаешь их. Из парения бьёшь двумя волнами, бесплатным рывком влетаешь и стреляешь в упор.",
    "bolterPath": [
     "hot_fists",
     "steady_grip",
     "keen_sense",
     "dodge_step",
     "hover_thrust",
     "dash_refund",
     "payback",
     "steady_fire",
     "hard_landing",
     "key_melee"
    ],
    "fistPath": [
     "axe_burst",
     "wave_armor",
     "sure_block",
     "self_charge",
     "shot_armor",
     "iron_windup",
     "second_wave",
     "pierce",
     "chase",
     "key_ranged"
    ]
   },
   {
    "bolterKey": "key_melee",
    "fistKey": "key_melee",
    "name": "Живой таран",
    "play": "Влетаешь в гущу и бьёшь «Дрожью земли», взрыв на выходе раскидывает всех на 15 м. Бесплатным рывком догоняешь отлетевших и казнишь: это и патроны, и заряд ранца.",
    "bolterPath": [
     "hot_fists",
     "steady_grip",
     "keen_sense",
     "dodge_step",
     "hover_thrust",
     "dash_refund",
     "kill_feed",
     "steady_fire",
     "hard_landing",
     "key_melee"
    ],
    "fistPath": [
     "ground_shake",
     "wave_armor",
     "sure_block",
     "self_charge",
     "shot_armor",
     "iron_windup",
     "exit_blast",
     "pierce",
     "chase",
     "key_melee"
    ]
   }
  ],
  "bolter": [
   {
    "id": "cold_dodge",
    "tier": "COMMON",
    "col": 1,
    "row": "top",
    "size": "fork",
    "name": "Холодный уворот",
    "kind": "ranged",
    "status": "ready",
    "effect": "Идеальный уворот полностью остужает болтеры. Раз в 15 с.",
    "why": "Стреляешь почти до предела, ждёшь чужого удара, точно уходишь и сразу стреляешь дальше.",
    "blocks": [
     "hot_fists"
    ],
    "unlocks": [
     "steady_grip"
    ]
   },
   {
    "id": "hot_fists",
    "tier": "COMMON",
    "col": 1,
    "row": "bottom",
    "size": "fork",
    "name": "Раскалённые кулаки",
    "kind": "melee",
    "status": "assemble",
    "effect": "Довёл болтеры до перегрева: 8 с заряженные удары готовятся вдвое быстрее, а первое попадание кулаком сразу остужает болтеры. Раз в 10 с.",
    "why": "Не боишься перегрева: дострелял до упора, ударил и снова стреляешь.",
    "blocks": [
     "cold_dodge"
    ],
    "unlocks": [
     "keen_sense"
    ]
   },
   {
    "id": "steady_grip",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "top",
    "size": "small",
    "name": "Твёрдая рука",
    "kind": "ranged",
    "status": "ready",
    "effect": "Отдача болтеров на 30 % слабее.",
    "why": "Держишь длинную очередь на дальнем враге и не борешься с прицелом.",
    "blocks": [],
    "unlocks": [
     "third_dodge",
     "keen_sense"
    ]
   },
   {
    "id": "keen_sense",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "bottom",
    "size": "small",
    "name": "Чутьё бойца",
    "kind": "both",
    "status": "ready",
    "effect": "Окно идеального уворота шире на четверть, на земле и в парении.",
    "why": "Уходишь от удара в последний миг и чаще получаешь метку карательного выстрела.",
    "blocks": [],
    "unlocks": [
     "dodge_step",
     "steady_grip"
    ]
   },
   {
    "id": "third_dodge",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "top",
    "size": "fork",
    "name": "Третий уворот",
    "kind": "ranged",
    "status": "new",
    "effect": "В парении три уворота на ранце вместо двух. Каждый возвращается за 3 с, как сейчас.",
    "why": "Дольше держишься в воздухе и можешь сделать три уворота подряд, не садясь.",
    "blocks": [
     "dodge_step"
    ],
    "unlocks": [
     "hover_thrust"
    ]
   },
   {
    "id": "dodge_step",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "bottom",
    "size": "fork",
    "name": "Уворот в счёт",
    "kind": "melee",
    "status": "new",
    "effect": "Посреди серии идеальный уворот считается за лёгкий удар. Один раз за серию.",
    "why": "Уворачиваешься внутри серии нарочно: два лёгких, уворот, и супер-удар готов.",
    "blocks": [
     "third_dodge"
    ],
    "unlocks": [
     "dash_refund"
    ]
   },
   {
    "id": "hover_thrust",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "top",
    "size": "small",
    "name": "Тяга в парении",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Пока ты в парении, ранец восстанавливается вдвое быстрее.",
    "why": "Последний заряд оставляешь на парение: висишь, стреляешь и копишь остальные.",
    "blocks": [],
    "unlocks": [
     "payback",
     "dash_refund"
    ]
   },
   {
    "id": "dash_refund",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "bottom",
    "size": "small",
    "name": "Рывок в цель",
    "kind": "melee",
    "status": "ready",
    "effect": "Попал ударом из рывка ранца: вернулась половина заряда ранца. Раз в 15 с.",
    "why": "Рывок заканчиваешь ударом, а не посадкой рядом. Следующий будет раньше.",
    "blocks": [],
    "unlocks": [
     "kill_feed",
     "hover_thrust"
    ]
   },
   {
    "id": "payback",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "top",
    "size": "fork",
    "name": "Карательный запас",
    "kind": "ranged",
    "status": "ready",
    "effect": "Карательный выстрел возвращает 20 патронов. Раз в 10 с.",
    "why": "На крупном враге патроны кончаются, а мелочи рядом нет: уворачиваешься от него и забираешь патроны по метке.",
    "blocks": [
     "kill_feed"
    ],
    "unlocks": [
     "steady_fire"
    ]
   },
   {
    "id": "kill_feed",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "bottom",
    "size": "fork",
    "name": "Запас палача",
    "kind": "melee",
    "status": "ready",
    "effect": "Казнь возвращает 30 патронов.",
    "why": "Ослабленного врага не дострелишь, а казнишь. Редко, зато сразу помногу.",
    "blocks": [
     "payback"
    ],
    "unlocks": [
     "hard_landing"
    ]
   },
   {
    "id": "steady_fire",
    "tier": "RELIC",
    "col": 6,
    "row": "top",
    "size": "small",
    "name": "Стойкий стрелок",
    "kind": "ranged",
    "status": "assemble",
    "effect": "После карательного выстрела или идеального блока 5 с тебя не сбить с ног.",
    "why": "Не отходишь после выстрела по метке, а стреляешь дальше в упор.",
    "blocks": [],
    "unlocks": [
     "key_ranged",
     "hard_landing"
    ]
   },
   {
    "id": "hard_landing",
    "tier": "RELIC",
    "col": 6,
    "row": "bottom",
    "size": "small",
    "name": "Жёсткая посадка",
    "kind": "melee",
    "status": "ready",
    "effect": "3 с после рывка ранца или «Кометы» тебя не сбить с ног, а удары врагов бьют на 25 % слабее.",
    "why": "Влетаешь в самую гущу и успеваешь начать серию.",
    "blocks": [],
    "unlocks": [
     "key_melee",
     "steady_fire"
    ]
   },
   {
    "id": "key_ranged",
    "tier": "RELIC",
    "col": 7,
    "row": "top",
    "size": "key",
    "name": "Призрак-стрелок",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Три идеальных уворота подряд, между соседними не больше 3 с, дают полный магазин. Раз в 30 с. Мелочь, убитая из болтера, не тратит патроны и почти сразу откатывает перегрев.",
    "why": "Живёшь уворотами. В толпе мелочи огонь не кончается, на крупных врагах патроны надо считать.",
    "blocks": [
     "key_melee"
    ],
    "unlocks": []
   },
   {
    "id": "key_melee",
    "tier": "RELIC",
    "col": 7,
    "row": "bottom",
    "size": "key",
    "name": "Штурмовик",
    "kind": "melee",
    "status": "assemble",
    "effect": "4 заряда ранца вместо 2. Казнь возвращает один заряд ранца, раз в 30 с.",
    "why": "Рывок тратишь на каждую цель, а не бережёшь на побег: влетел, казнил, улетел к следующему.",
    "blocks": [
     "key_ranged"
    ],
    "unlocks": []
   }
  ],
  "bolterAsks": {
   "1": "Что делать с перегревом?",
   "3": "Что даёт уворот?",
   "5": "Откуда патроны?",
   "7": "Какой ты боец?"
  },
  "fist": [
   {
    "id": "axe_burst",
    "tier": "COMMON",
    "col": 1,
    "row": "top",
    "size": "fork",
    "name": "Топор и очередь",
    "kind": "both",
    "status": "assemble",
    "effect": "Попал «Двойным топором»: 4 с болтеры не греются. Раз в 15 с.",
    "why": "Первый удар открывает огонь: бьёшь, отходишь или взлетаешь и поливаешь без оглядки на перегрев.",
    "blocks": [
     "ground_shake"
    ],
    "unlocks": [
     "wave_armor"
    ]
   },
   {
    "id": "ground_shake",
    "tier": "COMMON",
    "col": 1,
    "row": "bottom",
    "size": "fork",
    "name": "Дрожь земли",
    "kind": "melee",
    "status": "ready",
    "effect": "Вместо «Двойного топора» прыжок и удар двумя кулаками в пол. Достаёт всех вокруг, а не только впереди.",
    "why": "Окружили: удерживаешь кнопку и расчищаешь круг сразу, без серии и без заряда.",
    "blocks": [
     "axe_burst"
    ],
    "unlocks": [
     "sure_block"
    ]
   },
   {
    "id": "wave_armor",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "top",
    "size": "small",
    "name": "Броня от волны",
    "kind": "both",
    "status": "assemble",
    "effect": "Силовая волна, задевшая врага, возвращает половину деления брони. Раз в 8 с.",
    "why": "Чинишь броню в воздухе и не садишься ради удара.",
    "blocks": [],
    "unlocks": [
     "dodge_charge",
     "sure_block"
    ]
   },
   {
    "id": "sure_block",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "bottom",
    "size": "small",
    "name": "Верный блок",
    "kind": "melee",
    "status": "ready",
    "effect": "Окно идеального блока шире на четверть.",
    "why": "Чаще встречаешь удар блоком, а не уходишь: каждый такой блок это заряд.",
    "blocks": [],
    "unlocks": [
     "self_charge",
     "wave_armor"
    ]
   },
   {
    "id": "dodge_charge",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "top",
    "size": "fork",
    "name": "Заряд из уворота",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Идеальный уворот даёт заряд кулака, на земле и в парении. Раз в 5 с.",
    "why": "Берёшь заряд на волну прямо в воздухе и не садишься ради блока.",
    "blocks": [
     "self_charge"
    ],
    "unlocks": [
     "shot_armor"
    ]
   },
   {
    "id": "self_charge",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "bottom",
    "size": "fork",
    "name": "Самозаряд",
    "kind": "both",
    "status": "assemble",
    "effect": "Раз в 10 с сам появляется заряд кулака, пока их меньше двух.",
    "why": "На волну или отталкивание почти всегда есть заряд. Больше двух копишь блоком.",
    "blocks": [
     "dodge_charge"
    ],
    "unlocks": [
     "iron_windup"
    ]
   },
   {
    "id": "shot_armor",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "top",
    "size": "small",
    "name": "Броня за выстрел",
    "kind": "ranged",
    "status": "ready",
    "effect": "Карательный выстрел возвращает деление брони. Раз в 10 с.",
    "why": "Потерял броню и не убегаешь: ищешь уворот или парирование, потом бьёшь по метке.",
    "blocks": [],
    "unlocks": [
     "second_wave",
     "iron_windup"
    ]
   },
   {
    "id": "iron_windup",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "bottom",
    "size": "small",
    "name": "Стальной замах",
    "kind": "melee",
    "status": "ready",
    "effect": "Пока заряжаешь удар и бьёшь им, тебя не сбить с ног.",
    "why": "Не бросаешь замах, когда по тебе попали, и заряжаешь удар посреди врагов.",
    "blocks": [],
    "unlocks": [
     "exit_blast",
     "shot_armor"
    ]
   },
   {
    "id": "second_wave",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "top",
    "size": "fork",
    "name": "Вторая волна",
    "kind": "both",
    "status": "new",
    "effect": "В парении две силовые волны вместо одной, у каждой своя перезарядка 2 с. Вторая, если бить её в течение 3 с после первой, не тратит заряд кулака.",
    "why": "Окружили в воздухе: одна волна вперёд, вторая сразу назад.",
    "blocks": [
     "exit_blast"
    ],
    "unlocks": [
     "pierce"
    ]
   },
   {
    "id": "exit_blast",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "bottom",
    "size": "fork",
    "name": "Взрыв на выходе",
    "kind": "melee",
    "status": "assemble",
    "effect": "Заряженный удар тоже тратит заряд кулака: в конце отбрасывает всех вокруг и возвращает половину деления брони.",
    "why": "Не остаёшься в кольце врагов после большого удара.",
    "blocks": [
     "second_wave"
    ],
    "unlocks": [
     "chase"
    ]
   },
   {
    "id": "pierce",
    "tier": "RELIC",
    "col": 6,
    "row": "top",
    "size": "small",
    "name": "Огонь вдогонку",
    "kind": "ranged",
    "status": "assemble",
    "effect": "После взрыва заряда или волны 5 с болты пробивают врага насквозь и достают стоящего за ним.",
    "why": "Отбрасываешь толпу в одну сторону и стреляешь вдоль неё, а не по одному.",
    "blocks": [],
    "unlocks": [
     "key_ranged",
     "chase"
    ]
   },
   {
    "id": "chase",
    "tier": "RELIC",
    "col": 6,
    "row": "bottom",
    "size": "small",
    "name": "Погоня",
    "kind": "melee",
    "status": "assemble",
    "effect": "После взрыва заряда или волны следующий рывок ранца или «Комета» в течение 5 с бесплатны. Раз в 30 с.",
    "why": "Догоняешь отброшенных и продолжаешь серию. Стрелок тем же рывком уходит на дистанцию.",
    "blocks": [],
    "unlocks": [
     "key_melee",
     "pierce"
    ]
   },
   {
    "id": "key_ranged",
    "tier": "RELIC",
    "col": 7,
    "row": "top",
    "size": "key",
    "name": "Скорострел",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Скорострельность +50 %, точность от бедра +50 %, перегрев +50 %. Удары, силовая волна и казни сбрасывают часть перегрева.",
    "why": "Короткие яростные очереди, а между ними удар или казнь, чтобы сбить жар.",
    "blocks": [
     "key_melee"
    ],
    "unlocks": []
   },
   {
    "id": "key_melee",
    "tier": "RELIC",
    "col": 7,
    "row": "bottom",
    "size": "key",
    "name": "Бастион",
    "kind": "melee",
    "status": "assemble",
    "effect": "Взрыв заряда отбрасывает на 15 м вместо 7. Зарядов кулака 6 вместо 4.",
    "why": "Держишь место: копишь заряды и сам решаешь, когда вокруг станет пусто.",
    "blocks": [
     "key_ranged"
    ],
    "unlocks": []
   }
  ],
  "fistAsks": {
   "1": "С чего начать в толпе?",
   "3": "Откуда заряды кулака?",
   "5": "На что их тратить?",
   "7": "Какой ты боец?"
  }
 },
 {
  "key": "sdelka",
  "name": "Сделка",
  "idea": "Ближе всего к Path of Exile. Первый перк меняет привычку: даёт сильное и забирает удобное. Мост во втором столбце позволяет выбрать любую дорогу. На дороге сверху или снизу висят две сделки с ценой, взять можно одну.",
  "sacrifice": "Платишь самим стилем: бронёй за казни, запасом ранца, зарядом за блок. Вторая сделка своей дороги закрыта. Боковую сделку можно не брать совсем.",
  "weak": "Надо помнить до четырёх минусов сразу. Перков больше всего, по 16 в дереве.",
  "builds": [
   {
    "bolterKey": "key_ranged",
    "fistKey": "key_ranged",
    "name": "Небесный стрелок",
    "play": "Висишь в парении, болтеры быстро остывают на лету. Три уворота подряд дают полный магазин, и каждый может дать заряд на две волны. Кулаки нужны, только если прижали к земле.",
    "bolterPath": [
     "run_cool",
     "keen_sense",
     "dive_armor",
     "chase_strike",
     "hard_target",
     "payback",
     "third_jet",
     "key_ranged"
    ],
    "fistPath": [
     "dodge_deal",
     "free_wave",
     "free_blast",
     "bold_shot",
     "twin_wave",
     "heat_shield",
     "cool_charge",
     "key_ranged"
    ]
   },
   {
    "bolterKey": "key_ranged",
    "fistKey": "key_melee",
    "name": "Летучая крепость",
    "play": "Стреляешь с земли на бегу. Идеальный уворот остужает болтеры и даёт заряд, а один лёгкий удар отбрасывает толпу на 15 м, обратно под огонь. «Дрожь земли» держишь для тех, кто всё же добрался.",
    "bolterPath": [
     "run_cool",
     "keen_sense",
     "dive_armor",
     "chase_strike",
     "ice_dodge",
     "hard_target",
     "payback",
     "key_ranged"
    ],
    "fistPath": [
     "dodge_deal",
     "free_wave",
     "free_blast",
     "volley_armor",
     "guard_up",
     "force_shield",
     "ground_deal",
     "key_melee"
    ]
   },
   {
    "bolterKey": "key_melee",
    "fistKey": "key_ranged",
    "name": "Налётчик",
    "play": "Две секунды огня ставят метку, потом рывок и карательный выстрел. Перегрелся: 9 с тебя не сбить, а удары сбрасывают жар. Казнь возвращает заряд ранца, и летишь к следующему.",
    "bolterPath": [
     "overheat_fury",
     "keen_sense",
     "dive_armor",
     "kill_feed",
     "hard_landing",
     "kill_circle",
     "marked_prey",
     "key_melee"
    ],
    "fistPath": [
     "dodge_deal",
     "free_wave",
     "free_blast",
     "bold_shot",
     "heat_shield",
     "cool_charge",
     "takeoff_blast",
     "key_ranged"
    ]
   },
   {
    "bolterKey": "key_melee",
    "fistKey": "key_melee",
    "name": "Живой таран",
    "play": "Одна длинная очередь до перегрева, потом рывок в середину толпы. Дальше болтеры молчат, поэтому копятся и ранец, и заряды кулака. Заряженные удары не сбить, а рывок ранца зарядов не тратит.",
    "bolterPath": [
     "overheat_fury",
     "keen_sense",
     "dive_armor",
     "kill_feed",
     "hungry_pack",
     "hard_landing",
     "kill_circle",
     "key_melee"
    ],
    "fistPath": [
     "patience",
     "free_wave",
     "free_blast",
     "volley_armor",
     "rock",
     "guard_up",
     "force_shield",
     "key_melee"
    ]
   }
  ],
  "bolter": [
   {
    "id": "run_cool",
    "tier": "COMMON",
    "col": 1,
    "row": "top",
    "size": "fork",
    "name": "Не стой",
    "kind": "ranged",
    "status": "assemble",
    "effect": "На бегу и в парении болтеры остывают вдвое быстрее.",
    "price": "довёл до перегрева, и стрелять снова можно через 7 с вместо 4.",
    "why": "Стреляешь порциями на ходу и отпускаешь кнопку до красного.",
    "blocks": [
     "overheat_fury"
    ],
    "unlocks": [
     "keen_sense"
    ]
   },
   {
    "id": "overheat_fury",
    "tier": "COMMON",
    "col": 1,
    "row": "bottom",
    "size": "fork",
    "name": "Докрасна",
    "kind": "both",
    "status": "assemble",
    "effect": "После перегрева 9 с заряженные удары готовятся вдвое быстрее, и тебя не сбить с ног.",
    "price": "эти 9 с болтеры остывают вдвое медленнее.",
    "why": "Перегреваешь болтеры нарочно: одна длинная очередь перед дракой, потом кулаки.",
    "blocks": [
     "run_cool"
    ],
    "unlocks": [
     "dive_armor"
    ]
   },
   {
    "id": "keen_sense",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "top",
    "size": "small",
    "name": "Чутьё бойца",
    "kind": "both",
    "status": "ready",
    "effect": "Окно идеального уворота шире на четверть, на земле и в парении.",
    "why": "Уходишь от удара в последний миг и чаще получаешь метку карательного выстрела.",
    "blocks": [],
    "unlocks": [
     "chase_strike",
     "dive_armor"
    ]
   },
   {
    "id": "dive_armor",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "bottom",
    "size": "small",
    "name": "Броня с налёта",
    "kind": "melee",
    "status": "assemble",
    "effect": "Удар из рывка ранца по врагу возвращает половину деления брони. Раз в 5 с.",
    "why": "Без брони не отступаешь, а влетаешь в ближайшего врага.",
    "blocks": [],
    "unlocks": [
     "kill_feed",
     "keen_sense"
    ]
   },
   {
    "id": "ice_dodge",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_top",
    "size": "fork",
    "name": "Ледяной уворот",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Идеальный уворот полностью остужает болтеры. Раз в 15 с.",
    "price": "казни возвращают вдвое меньше брони.",
    "why": "Уворот заменяет паузу на остывание. За бронёй в толпу больше не ходишь.",
    "blocks": [
     "third_jet"
    ],
    "unlocks": []
   },
   {
    "id": "chase_strike",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "top",
    "size": "fork",
    "name": "Удар и очередь",
    "kind": "melee",
    "status": "assemble",
    "effect": "Попал ударом с разбега, ударом после уворота или силовой волной: 4 с болтеры греются вдвое слабее. Раз в 10 с.",
    "why": "Зажали: уворот, один удар и длинная очередь вместо бегства.",
    "blocks": [
     "kill_feed"
    ],
    "unlocks": [
     "ice_dodge",
     "hard_target"
    ]
   },
   {
    "id": "kill_feed",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "bottom",
    "size": "fork",
    "name": "Запас палача",
    "kind": "melee",
    "status": "ready",
    "effect": "Казнь возвращает 30 патронов.",
    "why": "Ослабленного врага не дострелишь, а казнишь. Редко, зато сразу помногу.",
    "blocks": [
     "chase_strike"
    ],
    "unlocks": [
     "hard_landing",
     "hungry_pack"
    ]
   },
   {
    "id": "hungry_pack",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_bottom",
    "size": "fork",
    "name": "Голодный ранец",
    "kind": "both",
    "status": "assemble",
    "effect": "Ранец восстанавливается вдвое быстрее.",
    "price": "пока стреляешь и ещё 3 с после, он не восстанавливается совсем.",
    "why": "Стреляешь одной короткой порцией, потом молчишь и копишь рывки кулаками.",
    "blocks": [
     "marked_prey"
    ],
    "unlocks": []
   },
   {
    "id": "hard_target",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "top",
    "size": "small",
    "name": "Трудная цель",
    "kind": "ranged",
    "status": "assemble",
    "effect": "В парении чужие выстрелы ранят на 20 % слабее.",
    "why": "Висишь напротив стрелков и перестреливаешь их, а не прячешься.",
    "blocks": [],
    "unlocks": [
     "payback"
    ]
   },
   {
    "id": "hard_landing",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "bottom",
    "size": "small",
    "name": "Жёсткая посадка",
    "kind": "melee",
    "status": "ready",
    "effect": "3 с после рывка ранца или «Кометы» тебя не сбить с ног, а удары врагов бьют на 25 % слабее.",
    "why": "Влетаешь в самую гущу и успеваешь начать серию.",
    "blocks": [],
    "unlocks": [
     "kill_circle"
    ]
   },
   {
    "id": "third_jet",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "side_top",
    "size": "fork",
    "name": "Третий уворот",
    "kind": "ranged",
    "status": "new",
    "effect": "В парении три уворота на ранце вместо двух.",
    "price": "каждый возвращается за 4,5 с вместо 3.",
    "why": "Три уворота подряд прямо в воздухе, потом ждёшь дольше.",
    "blocks": [
     "ice_dodge"
    ],
    "unlocks": []
   },
   {
    "id": "payback",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "top",
    "size": "small",
    "name": "Карательный запас",
    "kind": "ranged",
    "status": "ready",
    "effect": "Карательный выстрел возвращает 20 патронов. Раз в 10 с.",
    "why": "На крупном враге патроны кончаются, а мелочи рядом нет: уворачиваешься от него и забираешь патроны по метке.",
    "blocks": [],
    "unlocks": [
     "third_jet",
     "key_ranged"
    ]
   },
   {
    "id": "kill_circle",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "bottom",
    "size": "small",
    "name": "Круг казни",
    "kind": "melee",
    "status": "assemble",
    "effect": "Конец казни отбрасывает всех вокруг на 7 м. Раз в 10 с.",
    "why": "Казнишь в самой гуще: после казни вокруг пусто.",
    "blocks": [],
    "unlocks": [
     "key_melee",
     "marked_prey"
    ]
   },
   {
    "id": "marked_prey",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "side_bottom",
    "size": "fork",
    "name": "Наводка",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Две секунды огня по одному крупному врагу ставят на него метку карательного выстрела. Раз в 15 с.",
    "price": "после этого ранец 10 с не восстанавливается.",
    "why": "Сам выбираешь жертву издалека и не ждёшь её удара: очередь, рывок, выстрел по метке.",
    "blocks": [
     "hungry_pack"
    ],
    "unlocks": []
   },
   {
    "id": "key_ranged",
    "tier": "RELIC",
    "col": 6,
    "row": "top",
    "size": "key",
    "name": "Призрак-стрелок",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Три идеальных уворота подряд, между соседними не больше 3 с, дают полный магазин. Раз в 30 с. Мелочь, убитая из болтера, не тратит патроны и почти сразу откатывает перегрев.",
    "why": "Живёшь уворотами. В толпе мелочи огонь не кончается, на крупных врагах патроны надо считать.",
    "blocks": [
     "key_melee"
    ],
    "unlocks": []
   },
   {
    "id": "key_melee",
    "tier": "RELIC",
    "col": 6,
    "row": "bottom",
    "size": "key",
    "name": "Штурмовик",
    "kind": "melee",
    "status": "assemble",
    "effect": "4 заряда ранца вместо 2. Казнь возвращает один заряд ранца, раз в 30 с.",
    "why": "Рывок тратишь на каждую цель, а не бережёшь на побег: влетел, казнил, улетел к следующему.",
    "blocks": [
     "key_ranged"
    ],
    "unlocks": []
   }
  ],
  "bolterAsks": {},
  "fist": [
   {
    "id": "dodge_deal",
    "tier": "COMMON",
    "col": 1,
    "row": "top",
    "size": "fork",
    "name": "Заряд из уворота",
    "kind": "both",
    "status": "assemble",
    "effect": "Идеальный уворот даёт заряд кулака, на земле и в парении. Раз в 5 с.",
    "price": "идеальный блок заряда больше не даёт.",
    "why": "Заряд добываешь движением, а блок остаётся только защитой.",
    "blocks": [
     "patience"
    ],
    "unlocks": [
     "free_wave"
    ]
   },
   {
    "id": "patience",
    "tier": "COMMON",
    "col": 1,
    "row": "bottom",
    "size": "fork",
    "name": "Выдержка",
    "kind": "melee",
    "status": "assemble",
    "effect": "Заряд кулака сам появляется раз в 10 с, пока их меньше трёх.",
    "price": "каждый выстрел из болтеров начинает отсчёт заново. Залпы внутри ударов не в счёт.",
    "why": "Держишь палец подальше от спуска и дерёшься кулаками. Тому, кто много стреляет, не подходит.",
    "blocks": [
     "dodge_deal"
    ],
    "unlocks": [
     "free_blast"
    ]
   },
   {
    "id": "free_wave",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "top",
    "size": "small",
    "name": "Первая волна даром",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Раз в 20 с силовая волна в парении не тратит заряд кулака и работает даже без него.",
    "why": "Взлетаешь без запаса и всё равно можешь отогнать врага.",
    "blocks": [],
    "unlocks": [
     "bold_shot",
     "free_blast"
    ]
   },
   {
    "id": "free_blast",
    "tier": "MASTERCRAFTED",
    "col": 2,
    "row": "bottom",
    "size": "small",
    "name": "Взрыв даром",
    "kind": "melee",
    "status": "assemble",
    "effect": "Раз в 20 с взрыв от лёгкого удара не тратит заряд кулака.",
    "why": "Последний заряд не бережёшь, а начинаешь драку взрывом.",
    "blocks": [],
    "unlocks": [
     "volley_armor",
     "free_wave"
    ]
   },
   {
    "id": "twin_wave",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_top",
    "size": "fork",
    "name": "Вторая волна",
    "kind": "ranged",
    "status": "new",
    "effect": "В парении две силовые волны за один заряд кулака, у каждой своя перезарядка 2 с.",
    "price": "взрыв заряда на земле больше не возвращает броню.",
    "why": "Бережёшь заряды для неба: первой волной отбрасываешь ближних, второй следующих.",
    "blocks": [
     "takeoff_blast"
    ],
    "unlocks": []
   },
   {
    "id": "bold_shot",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "top",
    "size": "fork",
    "name": "Кураж",
    "kind": "ranged",
    "status": "assemble",
    "effect": "После карательного выстрела 5 с болтеры греются вдвое слабее.",
    "why": "Метку не пропускаешь: один выстрел по ней, и дальше длинная очередь.",
    "blocks": [
     "volley_armor"
    ],
    "unlocks": [
     "twin_wave",
     "heat_shield"
    ]
   },
   {
    "id": "volley_armor",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "bottom",
    "size": "fork",
    "name": "Броня из залпа",
    "kind": "both",
    "status": "assemble",
    "effect": "«Тиски», «Огневой таран» или супер-удар попали хотя бы три раза: вернулась половина деления брони. Раз в 10 с.",
    "why": "Без брони ищешь цель и доводишь серию до удара с залпом.",
    "blocks": [
     "bold_shot"
    ],
    "unlocks": [
     "guard_up",
     "rock"
    ]
   },
   {
    "id": "rock",
    "tier": "MASTERCRAFTED",
    "col": 3,
    "row": "side_bottom",
    "size": "fork",
    "name": "Скала",
    "kind": "melee",
    "status": "assemble",
    "effect": "Пока есть хоть один заряд кулака, заряженные удары не сбить, а удары врагов в это время бьют на 25 % слабее.",
    "price": "каждый уворот на земле тратит заряд. Рывок ранца и парение не в счёт.",
    "why": "Встаёшь и доводишь заряженный удар под чужими ударами. Блокируешь там, где раньше уворачивался.",
    "blocks": [
     "ground_deal"
    ],
    "unlocks": []
   },
   {
    "id": "heat_shield",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "top",
    "size": "small",
    "name": "Тепловой щит",
    "kind": "both",
    "status": "assemble",
    "effect": "После перегрева 5 с удары врагов бьют по тебе на треть слабее.",
    "why": "Перегрелся: не прячешься, а идёшь сбивать жар кулаками.",
    "blocks": [],
    "unlocks": [
     "cool_charge"
    ]
   },
   {
    "id": "guard_up",
    "tier": "ARTIFICER",
    "col": 4,
    "row": "bottom",
    "size": "small",
    "name": "Глухая защита",
    "kind": "melee",
    "status": "ready",
    "effect": "Пока готовишь заряженный удар, выстрелы врагов ранят на 30 % слабее.",
    "why": "Готовишь удар на ходу под обстрелом, а не ждёшь за углом.",
    "blocks": [],
    "unlocks": [
     "force_shield"
    ]
   },
   {
    "id": "takeoff_blast",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "side_top",
    "size": "fork",
    "name": "Взлёт со взрывом",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Вход в парение взрывает заряд кулака и отбрасывает всех вокруг. Раз в 10 с.",
    "price": "заряд уходит, даже если рядом никого нет.",
    "why": "Окружили: не бежишь, а взлетаешь, и толпа уже далеко под огнём.",
    "blocks": [
     "twin_wave"
    ],
    "unlocks": []
   },
   {
    "id": "cool_charge",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "top",
    "size": "small",
    "name": "Холодный заряд",
    "kind": "both",
    "status": "assemble",
    "effect": "Потратил заряд кулака на взрыв или волну: 5 с болтеры греются на 30 % слабее. Раз в 8 с.",
    "why": "Сначала отбрось, потом дай длинную очередь. Работает и в парении, и на земле.",
    "blocks": [],
    "unlocks": [
     "takeoff_blast",
     "key_ranged"
    ]
   },
   {
    "id": "force_shield",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "bottom",
    "size": "small",
    "name": "Силовой щит",
    "kind": "melee",
    "status": "assemble",
    "effect": "После взрыва заряда 5 с чужие выстрелы ранят на 25 % слабее.",
    "why": "Тратишь заряд перед броском на стрелков, а не только когда зажали.",
    "blocks": [],
    "unlocks": [
     "key_melee",
     "ground_deal"
    ]
   },
   {
    "id": "ground_deal",
    "tier": "ARTIFICER",
    "col": 5,
    "row": "side_bottom",
    "size": "fork",
    "name": "Дрожь земли",
    "kind": "melee",
    "status": "ready",
    "effect": "Удержание кнопки без лёгких ударов: прыжок и удар двумя кулаками в пол, достаёт всех вокруг.",
    "price": "«Двойного топора» больше нет.",
    "why": "Начинаешь бой прыжком в середину группы, а не ударом по одному врагу.",
    "blocks": [
     "rock"
    ],
    "unlocks": []
   },
   {
    "id": "key_ranged",
    "tier": "RELIC",
    "col": 6,
    "row": "top",
    "size": "key",
    "name": "Скорострел",
    "kind": "ranged",
    "status": "assemble",
    "effect": "Скорострельность +50 %, точность от бедра +50 %, перегрев +50 %. Удары, силовая волна и казни сбрасывают часть перегрева.",
    "why": "Короткие яростные очереди, а между ними удар или казнь, чтобы сбить жар.",
    "blocks": [
     "key_melee"
    ],
    "unlocks": []
   },
   {
    "id": "key_melee",
    "tier": "RELIC",
    "col": 6,
    "row": "bottom",
    "size": "key",
    "name": "Бастион",
    "kind": "melee",
    "status": "assemble",
    "effect": "Взрыв заряда отбрасывает на 15 м вместо 7. Зарядов кулака 6 вместо 4.",
    "why": "Держишь место: копишь заряды и сам решаешь, когда вокруг станет пусто.",
    "blocks": [
     "key_ranged"
    ],
    "unlocks": []
   }
  ],
  "fistAsks": {}
 }
];

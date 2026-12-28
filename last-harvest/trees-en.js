// The live tree uses the exact names, effects and trade-offs from the game.
// Archives share the same graph logic but have their own balance and wording.
function localiseTrees(source) {
  const tips = {
    bolter: {
      cold_dodge:'Fire until the barrels are almost hot, dodge an attack at the last second and keep shooting.',
      dash_cool:'When the bolters overheat, dash into an enemy and open fire at point-blank range.',
      chase_strike:'If you’re cornered, dodge, land one hit and follow it with a long burst.',
      fire_to_pack:'Pick off smaller enemies between dashes to get your next charge sooner.',
      third_jet:'You can dodge three times in a row in mid-air, but each dodge takes longer to recharge.',
      dodge_armor:'A well-timed dodge repairs your armour both on the ground and in the air.',
      dash_refund:'Finish the dash with a hit to bring your next dash closer.',
      fast_comet:'Charge a Ground Pound quickly to spend less time exposed above a swarm.',
      hard_target:'Hover in front of enemy shooters and keep firing while they return fire.',
      kill_circle:'Execute an enemy in the middle of a swarm to give yourself room to move.',
      payback:'When a lone elite drains your ammo, dodge its attack and take the Gun Strike.',
      pierce_burst:'Dash to line up several targets, then fire through them.',
      key_ranged:'A perfect dodge buys about three seconds of fire and two Power Waves. Pick off Minoris enemies to sustain a longer burst.',
      key_melee:'Dash to a target, execute it and use the recovered charge to reach the next one.'
    },
    fist: {
      self_charge:'Store charges quietly between fights. They no longer expire over time.',
      double_block:'Time a single block to power two blasts.',
      step_back:'Knock the swarm back with a light hit, sprint clear and resume firing from range.',
      gun_charge:'Take every Gun Strike to power your next blast, even while hovering.',
      twin_wave:'Two waves restore a full segment. Ground hits that spend adrenaline still restore armour.',
      wave_armor:'Choose this path to unlock the second shot. The base armour reward applies once per wave.',
      living_wall:'Keep three charges for protection and spend any extra charges on blasts.',
      ground_deal:'When surrounded, leap and hit the entire group at once.',
      cool_charge:'Push enemies back, then fire a long burst. This works in the air and on the ground.',
      force_shield:'Trigger a blast before rushing enemy shooters.',
      on_edge:'Watch the heat gauge and let go of the trigger just before the barrels overheat.',
      after_blast:'Knock the swarm away and fire from the hip as it closes in again.',
      key_ranged:'Alternate short bursts with melee strikes or finishers to keep heat under control.',
      key_melee:'Hold your ground, build up charges and choose when to clear the area.'
    }
  };
  const builds=['Sky Gunner','Flying Fortress','Raider','Living Ram'];
  const schemes={
    live:{
      name:'Current trees',
      play:[
        'Fire short bursts while hovering. A perfect dodge cools your bolters and restores armour and ammo. If surrounded, fire two Power Waves in a row.',
        'Gun Strikes return ammo and charge your fists. Keep three charges for defence and spend the rest to knock enemies back 15 metres.',
        'Open fire, then dash in and strike to cool your bolters for a point-blank burst. Crossing over to Rapid Fire costs you Ground Shake and Second Wave.',
        'Open with Ground Pound. A perfect block gives you two fist charges. Knock enemies back 15 metres and dash after them. A finisher restores a jump pack charge.'
      ]
    },
    dorogi:{
      name:'Two Paths',
      idea:'Your first perk sets your path. Take the upper branch for shooting or the lower one for melee. At the third column you can cross over or take the side perk.',
      sacrifice:'The other path closes. Crossing over costs you a side perk such as Second Wave or Ground Shake.',
      weak:'This version offers the fewest choices. Between forks, each perk leads straight to the next.',
      play:[
        'Hover and fire short bursts. Send a wave in each direction when pressed. Your fists recharge automatically. Perfect dodges cool the bolters, restore armour and refill the magazine.',
        'Dodge to set up a Gun Strike for ammo and a fist charge. Build up to six charges, keep three for defence and spend the rest to push enemies 15 metres away.',
        'Overheat your bolters, dash in and strike to cool them for a point-blank burst. Crossing from blocks to Rapid Fire costs you Ground Shake and Second Wave.',
        'Ground Pound into the swarm, block for two charges and knock enemies back 15 metres. Fire as they close in, dash to an elite and execute it to scatter the swarm and recover a jump pack charge.'
      ]
    },
    perekrestki:{
      name:'Crossroads',
      idea:'Every fork poses a combat question. Choose a ranged or melee solution. Between forks, take both connected perks to keep either option available at the next fork.',
      sacrifice:'Choosing one answer rules out the other, but you can change your style at every fork.',
      weak:'With ten active perks per tree, this version gives you the most freedom and the least guidance.',
      bolterAsks:{1:'Too much heat?',3:'Why dodge?',5:'More ammo?',7:'Your style?'},
      fistAsks:{1:'First strike?',3:'Get charges?',5:'Spend them?',7:'Your style?'},
      play:[
        'A perfect dodge cools the bolters and powers a wave. Clear space with two waves and fire through the swarm. Land for a single Thrust Jab and take off again.',
        'Block and dodge to store six charges. Push enemies 15 metres back and fire through them for five seconds. Take off and chain three perfect dodges to refill your magazine.',
        'Overheat your bolters and cool them with your first hit. Fire two waves from the air, dash in for free and shoot at point-blank range.',
        'Dash in and use Ground Shake. The final blast throws the swarm back 15 metres. Follow with a free dash and a finisher to recover ammo and a jump pack charge.'
      ]
    },
    sdelka:{
      name:'The Bargain',
      idea:'The first perk gives you a powerful bonus with a drawback. Cross over at the second column to reach either path. Each path offers two optional bargains.',
      sacrifice:'A bargain can cost you armour from finishers, jump pack reserves or charges from blocks. You may take one bargain per path or skip both.',
      weak:'Each tree has 16 perks. You may need to keep track of four drawbacks at once.',
      play:[
        'Hover to cool the bolters faster. Three perfect dodges in a row refill the magazine, and a dodge can give you a charge for two waves. Keep the fists for close calls on the ground.',
        'Fire on the run. A perfect dodge cools the bolters and charges a fist. One light hit sends the swarm 15 metres back into your line of fire. Save Ground Shake for anyone who gets through.',
        'Mark an enemy with two seconds of fire, dash in and take the Gun Strike. Overheating makes you steady for nine seconds. Hit enemies to cool the barrels and execute one to recover a jump pack charge.',
        'Fire until the bolters overheat and dash into the swarm. Stay off the trigger to recharge your fists and jump pack. Your charged attacks resist interruption and jump pack dashes preserve fist charges.'
      ]
    }
  };
  // Only mechanics that differ from the live tree are repeated here.
  const archived = {
    bolter:{
      third_dodge:['Third Dodge','You have three jump pack dodges while hovering. Each recharges in 3 seconds.','Chain three dodges in mid-air to stay aloft longer.'],
      fast_comet:['Swift Comet','Ground Pound charges to full power twice as fast.'],
      payback:["Punisher’s Reserve",'A Gun Strike restores 20 rounds. Cooldown is 10 seconds.'],
      key_ranged:['Ghost Gunner','Three perfect dodges in a row refill your magazine if each is within 3 seconds of the last. Cooldown is 30 seconds. Bolter kills on Minoris enemies cost no ammo and almost completely remove heat.','Keep shooting into groups of Minoris enemies. Conserve ammo against larger foes.'],
      hot_fists:['Hot Fists','After overheating, heavy attacks charge twice as fast for 8 seconds and the first fist hit cools the bolters instantly. Cooldown is 10 seconds.','Fire until the barrels overheat, land a punch and resume firing.'],
      steady_grip:['Steady Grip','Bolter recoil is reduced by 30%.','Keep a long burst on a distant target.'],
      keen_sense:['Keen Senses','The perfect dodge window is 25% longer on the ground and while hovering.','A last-second dodge opens up more Gun Strikes.'],
      dodge_step:['Dodge Combo','Once per combo, a perfect dodge counts as a light attack.','Land two light hits and dodge to set up the final slam.'],
      hover_thrust:['Hover Thrust','The jump pack recharges twice as fast while hovering.','Save one charge to hover and recover the rest while shooting.'],
      kill_feed:['Executioner’s Stock','A finisher restores 30 rounds.','Execute a weakened enemy to recover a large chunk of ammo.'],
      steady_fire:['Steady Aim','You cannot be knocked down for 5 seconds after a Gun Strike or perfect block.','Stay close and keep firing after a Gun Strike.'],
      hard_landing:['Hard Landing','For 3 seconds after a jump pack dash or Ground Pound, you cannot be knocked down and take 25% less melee damage.','Dive straight into the swarm and start your combo.'],
      run_cool:['Keep Moving','Bolters cool twice as fast while running or hovering.','Fire in bursts as you move and release the trigger before the gauge turns red.','Overheating locks the bolters for 7 seconds instead of 4.'],
      overheat_fury:['Red Hot','For 9 seconds after overheating, heavy attacks charge twice as fast and you cannot be knocked down.','Overheat the bolters with a long burst before switching to your fists.','Bolters cool at half speed for those 9 seconds.'],
      dive_armor:['Dive Armour','A jump pack dash attack restores half an armour segment on hit. Cooldown is 5 seconds.','Dash into the nearest target when you lose your armour.'],
      ice_dodge:['Icy Dodge','A perfect dodge fully cools the bolters. Cooldown is 15 seconds.','Dodge to keep firing without a pause. Plan ahead to restore armour.','Finishers restore half as much armour.'],
      hungry_pack:['Hungry Pack','The jump pack recharges twice as fast.','Fire one short burst, then switch to fists to recover your dashes.','It stops recharging while you shoot and for 3 seconds afterwards.'],
      marked_prey:['Target Lock','Fire at one large enemy for 2 seconds to mark it for a Gun Strike. Cooldown is 15 seconds.','Pick a distant target, fire a burst, dash in and take the Gun Strike.','Your jump pack stops recharging for 10 seconds.']
    },
    fist:{
      second_wave:['Second Wave','While hovering, you have two Power Waves with separate 2-second cooldowns. Fire the second within 3 seconds of the first to use it for free.','If surrounded in mid-air, fire one wave forwards and the next behind you.'],
      living_wall:['Living Wall','With at least three fist charges, you cannot be knocked down and take 20% less melee damage.'],
      ground_shake:['Ground Shake','Replaces Thrust Jab with a leaping slam that hits enemies in every direction.','Hold attack when surrounded to clear space without a combo or a charge.'],
      on_edge:['On the Edge','Release the trigger between 75% and 100% heat to double cooling speed. Overheating cancels the bonus.'],
      key_ranged:['Rapid Fire','Fire rate, hip-fire accuracy and heat generation all increase by 50%. Strikes, Power Waves and finishers reduce heat.'],
      axe_burst:['Jab and Burst','After Thrust Jab hits, your bolters generate no heat for 4 seconds. Cooldown is 15 seconds.','Open with a hit, step back or take off, then hold the trigger.'],
      sure_block:['Sure Block','The perfect block window is 25% longer.','Block incoming attacks more often to gain extra charges.'],
      dodge_charge:['Dodge Charge','A perfect dodge grants a fist charge on the ground or while hovering. Cooldown is 5 seconds.','Earn a charge for your next wave without landing to block.'],
      shot_armor:['Gun Strike Armour','A Gun Strike restores one armour segment. Cooldown is 10 seconds.','Dodge or parry to set up a Gun Strike when your armour breaks.'],
      iron_windup:['Iron Wind-up','You cannot be knocked down while charging or delivering a heavy attack.','Finish charging your strike even under pressure.'],
      exit_blast:['Final Blast','A charged strike spends a fist charge at the end, knocking back nearby enemies and restoring half an armour segment.','Create space at the end of a big hit.'],
      pierce:['Follow-up Fire','For 5 seconds after a blast or wave, bolts punch through one additional enemy.','Push enemies in one direction, then fire down the line.'],
      chase:['Pursuit','Your next jump pack dash or Ground Pound is free within 5 seconds of a blast or wave. Cooldown is 30 seconds.','Chase enemies you knocked back or use the free dash to gain distance.'],
      dodge_deal:['Dodge Charge','A perfect dodge grants a fist charge on the ground or while hovering. Cooldown is 5 seconds.','Earn charges by moving and use blocks for defence.','Perfect blocks no longer grant charges.'],
      patience:['Patience','Gain a fist charge every 10 seconds while you have fewer than three.','Stay off the trigger and fight with your fists to build up charges.','Each bolter shot resets the timer. Bursts built into melee attacks are exempt.'],
      free_wave:['Free Wave','Once every 20 seconds, fire a Power Wave while hovering for free, even with no fist charges.','Take off with empty fists and push enemies away.'],
      free_blast:['Free Blast','Once every 20 seconds, a blast from a light strike costs no fist charge.','Open with a blast even when you have just one charge left.'],
      twin_wave:['Second Wave','While hovering you can fire two Power Waves for one fist charge, each on a separate 2-second cooldown.',null,'A charge blast on the ground no longer restores armour.'],
      bold_shot:['Momentum','Bolters generate half as much heat for 5 seconds after a Gun Strike.','Take a Gun Strike, then follow up with a long burst.'],
      volley_armor:['Volley Armour','Land at least three hits with the Vice, Fire Ram or the final slam to restore half an armour segment. Cooldown is 10 seconds.','When your armour breaks, finish your combo with a volley.'],
      rock:['Immovable','With at least one fist charge, your charged attacks cannot be interrupted and you take 25% less melee damage during them.','Block to hold your ground and finish your heavy attack.','Each ground dodge costs a charge. Jump pack dashes and hovering are exempt.'],
      heat_shield:['Heat Shield','Take one third less melee damage for 5 seconds after overheating.','Close in and use your fists to shed heat.'],
      guard_up:['Guard Up','Take 30% less ranged damage while charging a heavy attack.','Prepare a strike while advancing under fire.'],
      takeoff_blast:['Blast Off','Entering hover mode detonates a fist charge and knocks back nearby enemies. Cooldown is 10 seconds.','Take off when surrounded and shoot into the scattered swarm.','The charge is spent even if no enemies are nearby.'],
      ground_deal:['Ground Shake','Hold attack without a preceding light hit to leap up and slam both fists into the ground, hitting all nearby enemies.','Open with a leap into the middle of a group.','Replaces Thrust Jab.']
    }
  };
  const previous = {
    kill_circle:{effect:'After a Finisher, all enemies within 7 metres are knocked back. Cooldown is 10 seconds.'},
    self_charge:{why:'You’ll usually have a charge ready for a wave or blast. Block to build up more than two.'},
    twin_wave:{why:'Save a charge for the air. Push back the first line with one wave and the next line with the second.'},
    wave_armor:{effect:'While hovering, hitting an enemy with the Power Wave restores half an Armour Segment. Cooldown is 8 seconds.',why:'Repair your armour in mid-air without having to land a melee strike.'}
  };
  return source.map((v,index)=>{
    const scheme=schemes[v.key];
    const tree={...v,...scheme,builds:v.builds.map((b,i)=>({...b,name:builds[i],play:scheme.play[i]}))};
    for(const weapon of ['bolter','fist']){
      tree[weapon]=v[weapon].map(node=>{
        const override=index && archived[weapon][node.id];
        const [name,effect,why,price]=override || [];
        const base=source[0][weapon].find(n=>n.id===node.id)?.en;
        const prior=index && previous[node.id];
        return {...node,name:name||base.name,effect:effect||prior?.effect||base.effect,
          why:why||prior?.why||tips[weapon][node.id],price:override?price:base.price};
      });
    }
    return tree;
  });
}

// Guide-defined role profiles, not observed per-build win rates.
// Only the six heroes with a distinct retained alternate route need a
// separate profile. No low-sample souvenir is promoted into the main group.
// 'key order' uses each actual D5 key/name pair from spellOrders.
const roleProfiles67={
 'Troll Warlord':{
  'Physical damage':{
   sou:{"Rage Band":10,"Yurnero's Katana":8,"Snowball from Cobalt":7,"Flightless Tachi":6,"Nothl Spear":5,"Gatling Core":5,"Jaw of the Vile":4,"Hypnotic Salts":5,"Trick Hatchets":-6,"Berserker's Kit":-5,"Aziyog Scythe":-4},
   skills:"W/E D D W/E D R D W/E W/E F F R F F",
   branches:{Attack:1.55,Spells:.35}
  },
  'Hybrid':{
   sou:{"Trick Hatchets":12,"Berserker's Kit":11,"Hypnotic Salts":5,"Aziyog Scythe":6,"Nightsilver Glaive":4,"Ultimyr Hellchains":5,"Rage Band":1,"Gatling Core":-6,"Flightless Tachi":-3,"Yurnero's Katana":-2},
   aug:[[/^Whirling Axes/,/Axe Damage|Cooldown|Additional Levels|Range/]],
   secondary:[[/^Battle Trance$/, /Cooldown|Lifesteal|Attack Speed/],[/^Fervor$/, /Attack Speed/]],
   skills:"W/E D W/E D W/E R W/E D D F F R F F",
   branches:{Attack:.78,Spells:1.50,Resources:1.12}
  }
 },
 'Gyrocopter':{
  'Physical damage':{
   sou:{"Napalm Array":9,"Gatling Core":8,"Flightless Tachi":7,"Jaw of the Vile":6,"Slyrak's Heart":3,"Wingman's Badge":1,"Rocket Rig":-5,"Aviator's Radio":-4,"Nightsilver Glaive":-2},
   skills:"E Q E Q E R E Q Q W W R W W", branches:{Attack:1.55,Spells:.70}
  },
  'Magic':{
   sou:{"Wingman's Badge":9,"Rocket Rig":8,"Aviator's Radio":6,"Aggron's Lucky Tibia":5,"Keen Beacon":5,"Gorgon's Gem":4,"Napalm Array":-5,"Gatling Core":-6,"Flightless Tachi":-6},
   aug:[[/^Call Down$/, /Strikes|Cooldown|Radius/],[/^Rocket Barrage$/, /Rockets|Cooldown|Radius/],[/^Homing Missile$/, /Damage|Charge Restore/]],
   secondary:[[/^Flak Cannon$/, /Cooldown/]],
   skills:"Q W Q E Q R Q W W W E R E E",branches:{Attack:.38,Spells:1.50,Resources:1.12}
  }
 },
 'Lina':{
  'Physical damage':{
   sou:{"Smoldering Soul":12,"Brightest Core":7,"Gatling Core":6,"Flightless Tachi":6,"Side Gunner":7,"Olympian Gauntlets":5,"Splintered Bolt":1,"Dragon Wings":-5,"Aggron's Lucky Tibia":-4},
   skills:"Q E E W E R E Q Q Q W R W W",branches:{Attack:1.55,Spells:.60}
  },
  'Magic':{
   sou:{"Splintered Bolt":9,"Dragon Wings":10,"Gorgon's Gem":6,"Staff of the Scion":6,"Keen Beacon":5,"Aggron's Lucky Tibia":4,"Grand Magus Staff":5,"Smoldering Soul":-6,"Gatling Core":-5,"Flightless Tachi":-5},
   aug:[[/^Laguna Blade$/, /Damage|Cooldown/],[/^Dragon Slave$/, /Damage|Cooldown|Width/],[/^Light Strike Array$/, /Damage|Cooldown|Radius/]],
   secondary:[[/^Slow Burn$/, /Damage/],[/^Fiery Soul$/, /Max Stacks/]],
   skills:"Q W Q E Q R Q W W W E R E E",branches:{Attack:.38,Spells:1.50,Resources:1.12}
  }
 },
 'Kunkka':{
  'Control':{
   sou:{"Captain's Wheel":9,"Tiny Boat":8,"Sea Legs":7,"Nishai Totem":6,"Aggron's Lucky Tibia":5,"Explosive Boots":4,"Claddish Cutlass":-6,"Old Pebble":-4,"Yurnero's Katana":-5},
   aug:[[/^Ghostship$/, /Damage|Cooldown|Stun/],[/^Torrent$/, /Damage|Cooldown|Radius/],[/^Admiral's Rum$/, /Damage Delayed/]],
   secondary:[[/^X Marks the Spot$/, /Bonus/]],
   skills:"Q W Q W Q R Q W W W E R E E",branches:{Attack:.50,Spells:1.45,Survival:1.15}
  },
  'Physical':{
   sou:{"Claddish Cutlass":12,"Snowball from Cobalt":8,"Old Pebble":7,"Jaw of the Vile":5,"Yurnero's Katana":5,"Captain's Wheel":0,"Sea Legs":-6,"Tiny Boat":-5},
   skills:"W Q W Q W R W Q Q Q E R E E",branches:{Attack:1.55,Spells:.65}
  }
 },
 'Dazzle':{
  'Support':{
   sou:{"Dezun Charm":9,"Gravedigger's Cloak":9,"Fundamental Threads":7,"Frogling Bell":6,"Circlet of the Omniscience":4,"Hexbloom Orchid":-5,"Nothl Sigil":-3,"Keen Beacon":-2},
   aug:[[/^Shallow Grave$/, /Cooldown|Duration|Heal Amplification|Additional Levels/],[/^Shadow Wave$/, /Cooldown|Targets/]],
   secondary:[[/^Nothl Projection$/, /Cooldown|Duration|Cast Range/],[/^Weave$/, /Armor/]],
   skills:"E W E W E R E W W Q Q R Q Q",branches:{Attack:.38,Spells:1.50,Survival:1.15,Resources:1.12}
  },
  'Hybrid':{
   sou:{"Hexbloom Orchid":12,"Nothl Sigil":8,"Keen Beacon":3,"Frogling Bell":2,"Side Gunner":5,"Staff of the Scion":4,"Dezun Charm":-4,"Gravedigger's Cloak":-6},
   aug:[[/^Weave$/, /Armor/],[/^Shadow Wave$/, /Damage|Cooldown/]],
   secondary:[[/^Shadow Wave$/, /Targets/],[/^Poison Touch$/, /Damage|Cooldown/],[/^Shallow Grave$/, /Cooldown|Duration/]],
   skills:"E Q E Q E R E Q Q W W R W W",branches:{Attack:1.45,Spells:.90,Resources:1.08}
  }
 },
 'Keeper of the Light':{
  'Support':{
   sou:{"Prayer Beads":12,"Sanctified Shroud":10,"Celestial Saddle":7,"Fundamental Threads":6,"Aggron's Lucky Tibia":4,"Wizard's Staff":-4,"Staff of the Scion":-3},
   aug:[[/^Chakra Magic$/, /Cooldown|Mana Restore|Additional Levels/],[/^Spirit Form$/, /Illuminate Heal|Cooldown|Duration/]],
   secondary:[[/^Illuminate$/, /Cooldown|Damage/],[/^Blinding Light$/, /Cooldown|Duration/]],
   skills:"Q E E Q E R E Q Q W W R W W",branches:{Attack:.30,Spells:1.38,Resources:1.45,Survival:1.12}
  },
  'Magic':{
   sou:{"Wizard's Staff":10,"Celestial Saddle":8,"Keen Beacon":7,"Staff of the Scion":5,"Gorgon's Gem":5,"Aggron's Lucky Tibia":4,"Prayer Beads":-5,"Sanctified Shroud":-3},
   aug:[[/^Illuminate$/, /Max Damage|Cooldown|Range/],[/^Spirit Form$/, /Cooldown|Duration/],[/^Blinding Light$/, /Damage/]],
   secondary:[[/^Chakra Magic$/, /Cooldown|Mana Restore|Additional Levels/]],
   skills:"Q E Q W Q R Q E E E W R W W",branches:{Attack:.30,Spells:1.65,Resources:.85}
  }
 }
};


// V68: leaderboard reports corroborate roles; they never enter DotaTrack PR/WR denominators.
// New variants deliberately require the corresponding souvenir; support/physical remain default.
W['Mirana'].push(['Magic',["Treads of Ermacor","Octarine Core","Trident","Spell Prism","Wind Waker","Aghanim's Scepter"],
 "Requires Starcaller's Sight. Starstorm damage, cooldown and channel time; the final six-item plan combines multiple observed runs, not a measured six-item win rate.",[]]);
W['Oracle'].push(['Turrets',["Force Boots","Octarine Core","Aghanim's Scepter","Spell Prism","Wind Waker","Trident"],
 "Requires Keen Beacon. Frequent spells create turrets; keep the save capability. Use the Support route if Keen Beacon is unavailable.",[]]);
W['Troll Warlord'][1][1]=["Treads of Ermacor","Aghanim's Scepter","Ristul's Devotion","Spell Prism","Paladin Sword","Wind Waker"];
W['Troll Warlord'][1][2]="Axes spam: Scepter, cooldown and axe damage are the engine. Paladin Sword supports sustain instead of Daedalus; Nothl Spear is a useful mana-cost workaround if available. Can damage the final boss and clear waves; the record runs needed unusually strong cooldown rolls.";
W['Gyrocopter'][1][2]="Spell build works against the boss as well as waves. Wingman's Badge supports Call Down; Keen Beacon is an optional turret synergy, not a guaranteed opening choice.";
W['Lina'][1][2]="Spell damage against Cogliacci as well as waves; Splintered Bolt enables repeated Laguna hits on isolated targets. Cooldown and direct spell scaling, not physical crits.";
W['Legion Commander'][0][1]=["Sabatons of Mordiggian","Daedalus","Ristul's Devotion","Watcher's Gaze","Assault Cuirass","Satanic"];
W['Legion Commander'][0][2]="Single-target crits, Moment of Courage and armor reduction. Watcher's Gaze appeared in 8/17 ranked D5 rows; DotaTrack D5 15% final-inventory presence and 63.7% WR versus Scepter 20% and 56.8%. Association, not a measured upgrade in WR.";
W['Sniper'][0][1]=["Treads of Ermacor","Daedalus","Moon Shard","Hydra's Breath","Satanic","Ballista"];
W['Sniper'][0][2]="Boss focus: Moon Shard appeared in 9/17 ranked D5 rows versus Mjollnir in 1/17; DotaTrack D5 final-inventory WR 38.9% versus 40.1%. This is a boss-priority tradeoff, not evidence that Moon Shard wins more overall.";
W['Windranger'][0][1]=["Power Treads","Daedalus","Watcher's Gaze","Hydra's Breath","Satanic","Ballista"];
W['Windranger'][0][2]="Single-target crit and armor reduction. Watcher's Gaze appeared in 8/17 ranked D5 rows versus Mjollnir in 1/17; DotaTrack D5 WR 60.8% versus 49.0%. The guide keeps Hydra's Breath to retain wave coverage.";
for (const n of ["Legion Commander","Sniper","Windranger"]) {
 H[n][1]=[...W[n][0][1]];H[n][2]=H[n][1].filter(x=>Object.prototype.hasOwnProperty.call(R,x));
}
shopping['Force Boots']=[...R['Force Boots']];
shopping['Paladin Sword']=[...R['Paladin Sword']];
shopping['Moon Shard']=['Hyperstone','Hyperstone'];

roleProfiles67['Mirana']={
 'Physical damage':{sou:{"Sunburst Quiver":7,"Starcaller's Sight":-3,"Gatling Core":5,"Moonlit Fletching":4},skills:"Q E E W E R E Q Q Q W R W W",branches:{Attack:1.55,Spells:.60}},
 'Magic':{required:"Starcaller's Sight",sou:{"Starcaller's Sight":8,"Aggron's Lucky Tibia":4,"Staff of the Scion":4,"Keen Beacon":3},
 aug:[[/^Starstorm$/, /Damage|Cooldown & Mana Cost/]], secondary:[[/^Starstorm$/, /Additional Levels|Radius/],[/^Sacred Arrow$/, /Damage|Cooldown/]],
 skills:"Q E Q W Q R Q E E E W R W W",branches:{Attack:.35,Spells:1.50,Resources:1.12}}
};
roleProfiles67['Oracle']={
 'Support':{sou:{},aug:[[/^False Promise$/, /Cooldown|Duration|Delayed Heal Amplification/],[/^Purifying Flames$/, /Heal Per Second|Cooldown/]],secondary:[[/^Fortune's End$/, /Cooldown/],[/^Fate's Edict$/, /Charge Restore Time|Damage Reduction/]],skills:"Q E E W E R E Q Q Q W R W W",branches:{Attack:.32,Spells:1.35,Resources:1.25,Survival:1.12}},
 'Turrets':{required:"Keen Beacon",sou:{"Keen Beacon":8,"Aggron's Lucky Tibia":4,"Staff of the Scion":4},
 aug:[[/^Fortune's End$/, /Cooldown/],[/^Purifying Flames$/, /Cooldown/],[/^Fate's Edict$/, /Charge Restore Time/]],secondary:[[/^False Promise$/, /Cooldown|Duration/],[/^Rain of Destiny$/, /Cooldown/]],
 skills:"Q E Q W Q R Q E E E W R W W",branches:{Attack:.30,Spells:1.50,Resources:1.12}}
};
roleProfiles67['Troll Warlord'].Hybrid.aug=[[/^Whirling Axes/, /Axe Damage|Cooldown & Mana Cost/]];
roleProfiles67['Troll Warlord'].Hybrid.secondary=[[/^Whirling Axes/, /Additional Levels|Range/],[/^Battle Trance$/, /Cooldown|Lifesteal/]];
roleProfiles67['Troll Warlord'].Hybrid.sou["Nothl Spear"]=9;
roleProfiles67['Lina'].Magic.aug=[[/^Laguna Blade$/, /Damage|Cooldown/],[/^Slow Burn$/, /Damage/]];
roleProfiles67['Lina'].Magic.secondary=[[/^Dragon Slave$/, /Damage|Cooldown/],[/^Light Strike Array$/, /Damage|Cooldown/]];
roleProfiles67['Lina'].Magic.sou["Splintered Bolt"]=10;
roleProfiles67['Lina'].Magic.sou["Dragon Wings"]=7;

// Specific named augment tiers are recommendations corroborated by the source, not a new win-rate model.
const observedAugRules68={
 'Axe':{aug:[[/^Counter Helix$/, /Damage$|Additional Levels/]],secondary:[[/^Berserker's Call$/, /Cooldown|Bonus Armor/],[/^Counter Helix$/, /Radius|Attack Damage Reduction/]]}
};

// V71: role-specific editorial tie-breaks and secondary options. Never change reported rates.
const secondarySou71={
 Mirana:{Magic:["Gatling Core","Nightsilver Glaive","Side Gunner","Sunburst Quiver","Olympian Gauntlets","Flightless Tachi","Jaw of the Vile","Paragon's Hammer","Gummy Vitamin","Slyrak's Heart","Old Pebble","Lightning General's Hat"]},
 Gyrocopter:{Magic:["Napalm Array","Gatling Core","Jaw of the Vile","Slyrak's Heart","Old Pebble","Nightsilver Glaive","Olympian Gauntlets","Flightless Tachi","Gummy Vitamin"]},
 Lina:{Magic:["Side Gunner","Gatling Core","Flightless Tachi","Olympian Gauntlets","Slyrak's Heart","Nightsilver Glaive","Smoldering Soul","Brightest Core"]},
 'Troll Warlord':{Hybrid:["Yurnero's Katana","Snowball from Cobalt","Jaw of the Vile","Aziyog Scythe","Gatling Core","Flightless Tachi","Rage Band","Nightsilver Glaive","Old Pebble","Fishing Pole"]}
};
Object.assign(roleProfiles67.Mirana.Magic.sou,{"Frostburn Skull":6,"Moonstrider Saddle":4,"Moonlit Fletching":4,"Aggron's Lucky Tibia":6});
Object.assign(roleProfiles67.Gyrocopter.Magic.sou,{"Grand Magus Staff":5,"Aggron's Lucky Tibia":6});
Object.assign(roleProfiles67.Lina.Magic.sou,{"Frostburn Skull":5});
secondarySou71.Gyrocopter.Magic.push("Zaru'Kina Cape","Skeletal Grimoire","King's Pincer","Lightning General's Hat");
secondarySou71.Mirana.Magic.push("Aiushtha's Pendant","Zaru'Kina Cape");

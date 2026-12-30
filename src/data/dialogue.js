// Bilingual English & Malayalam Dialogue and Voice-Over Lines
// Every line has an audio ID matching public/assets/vo/<lang>/<id>.mp3

export const DIALOGUE = {
  intro: [
    {
      id: 'intro_1',
      en: 'Hey! Welcome to Rainbow Galaxy!',
      ml: 'ഹേയ്! റെയിൻബോ ഗാലക്സിയിലേക്ക് സ്വാഗതം!'
    },
    {
      id: 'intro_2',
      en: 'Oh no! The powerful Rainbow Crystal has disappeared across twenty magical worlds!',
      ml: 'അയ്യോ! ശക്തമായ റെയിൻബോ ക്രിസ്റ്റൽ ഇരുപത് മായാലോകങ്ങളിലായി അപ്രത്യക്ഷമായി!'
    },
    {
      id: 'intro_3',
      en: 'Put on your cool sunglasses, Cosmic Ghost! Let us start our adventure!',
      ml: 'കൂൾ സൺഗ്ലാസ് വെക്കൂ കോസ്മിക് ഗോസ്റ്റ്! നമുക്ക് നമ്മുടെ യാത്ര തുടങ്ങാം!'
    }
  ],

  common: {
    star_1: {
      id: 'star_1',
      en: 'Wow! You found a magical star!',
      ml: 'കൊള്ളാം! ഒരു മാജിക്കൽ സ്റ്റാർ കിട്ടി!'
    },
    star_2: {
      id: 'star_2',
      en: 'Awesome! Another shining star!',
      ml: 'അടിപൊളി! മറ്റൊരു തിളങ്ങുന്ന സ്റ്റാർ കൂടി!'
    },
    enemy_warn: {
      id: 'enemy_warn',
      en: 'Watch out! An enemy is coming!',
      ml: 'സൂക്ഷിക്കൂ! ശത്രു വരുന്നുണ്ട്!'
    },
    hit_ouch: {
      id: 'hit_ouch',
      en: 'Ouch! Stay cool and watch your step!',
      ml: 'അയ്യോ! ശ്രദ്ധിച്ചു മുന്നോട്ട് പോകൂ!'
    },
    power_unlock: {
      id: 'power_unlock',
      en: 'New cosmic power unlocked! Try it out!',
      ml: 'പുതിയ കോസ്മിക് ശക്തി ലഭിച്ചു! ഉപയോഗിച്ചു നോക്കൂ!'
    },
    portal_open: {
      id: 'portal_open',
      en: 'The magical portal is open! Jump in!',
      ml: 'മാജിക്കൽ പോർട്ടൽ തുറന്നിരിക്കുന്നു! അകത്തേക്ക് ചാടൂ!'
    },
    level_complete: {
      id: 'level_complete',
      en: 'Amazing! Level completed!',
      ml: 'അടിപൊളി! ലെവൽ പൂർത്തിയായി!'
    },
    game_over: {
      id: 'game_over',
      en: 'Oh no, do not give up! Let us try again!',
      ml: 'സാരമില്ല, തോൽക്കരുത്! നമുക്ക് വീണ്ടും ശ്രമിക്കാം!'
    },
    boss_start: {
      id: 'boss_start',
      en: 'Let us defeat the giant boss!',
      ml: 'നമുക്ക് ഭീമൻ ബോസിനെ തോൽപ്പിക്കാം!'
    },
    boss_final: {
      id: 'boss_final',
      en: 'Let us defeat the final boss and save Rainbow Galaxy!',
      ml: 'നമുക്ക് അവസാനത്തെ ബോസിനെ തോൽപ്പിച്ച് റെയിൻബോ ഗാലക്സിയെ രക്ഷിക്കാം!'
    },
    key_found: {
      id: 'key_found',
      en: 'Nice! You collected a golden key!',
      ml: 'കൊള്ളാം! ഒരു സ്വർണ്ണ താക്കോൽ കിട്ടി!'
    },
    puzzle_solved: {
      id: 'puzzle_solved',
      en: 'Brilliant! The secret door is unlocked!',
      ml: 'മിടുക്കൻ! രഹസ്യ വാതിൽ തുറന്നിരിക്കുന്നു!'
    },
    victory_final: {
      id: 'victory_final',
      en: 'Woohoo! The Rainbow Crystal is back! You saved the Rainbow Galaxy!',
      ml: 'ഹൂറേ! റെയിൻബോ ക്രിസ്റ്റൽ തിരിച്ചെത്തി! നിങ്ങൾ റെയിൻബോ ഗാലക്സിയെ രക്ഷിച്ചു!'
    }
  },

  levels: {
    1: {
      intro: { id: 'l1_intro', en: 'Level 1: Rainbow Cloud World! Jump across clouds and collect stars!', ml: 'ലെവൽ ഒന്ന്: റെയിൻബോ ക്ലൗഡ് വേൾഡ്! മേഘങ്ങളിലൂടെ ചാടി നക്ഷത്രങ്ങൾ ശേഖരിക്കൂ!' },
      complete: { id: 'l1_done', en: 'Cloud World cleared! Rainbow Dash looks super cool!', ml: 'ക്ലൗഡ് വേൾഡ് ജയിച്ചു! റെയിൻബോ ഡാഷ് അടിപൊളിയാണ്!' }
    },
    2: {
      intro: { id: 'l2_intro', en: 'Level 2: Candy Forest! Watch out for sticky candy traps!', ml: 'ലെവൽ രണ്ട്: കാൻഡി ഫോറസ്റ്റ്! മധുരമുള്ള കെണികൾ സൂക്ഷിക്കൂ!' },
      complete: { id: 'l2_done', en: 'Sweet victory in Candy Forest!', ml: 'കാൻഡി ഫോറസ്റ്റിൽ മധുരമുള്ള വിജയം!' }
    },
    3: {
      intro: { id: 'l3_intro', en: 'Level 3: Underwater World! Swim with bubbles and dodge sea creatures!', ml: 'ലെവൽ മൂന്ന്: അണ്ടർവാട്ടർ വേൾഡ്! കടൽ ജീവികളെ ഒഴിവാക്കി നീന്തൂ!' },
      complete: { id: 'l3_done', en: 'Splashtastic! You conquered the ocean!', ml: 'ഗംഭീരം! നിങ്ങൾ കടലിനെ കീഴടക്കി!' }
    },
    4: {
      intro: { id: 'l4_intro', en: 'Level 4: Lava Mountain! Avoid hot lava and falling volcanic rocks!', ml: 'ലെവൽ നാല്: ലാവ മൗണ്ടൻ! ചൂടുള്ള ലാവയും വീഴുന്ന പാറകളും സൂക്ഷിക്കൂ!' },
      complete: { id: 'l4_done', en: 'Too hot to handle, yet you stayed cool!', ml: 'ചൂടേറിയ ലാവയെ നിങ്ങൾ കൂളായി മറികടന്നു!' }
    },
    5: {
      intro: { id: 'l5_intro', en: 'Level 5: Haunted Forest! Find hidden misty paths and dodge spooky foes!', ml: 'ലെവൽ അഞ്ച്: ഹോണ്ടഡ് ഫോറസ്റ്റ്! രഹസ്യ വഴികൾ കണ്ടെത്തി പ്രേതങ്ങളെ സൂക്ഷിക്കൂ!' },
      complete: { id: 'l5_done', en: 'Even spooky ghosts cannot scare our Cosmic Ghost!', ml: 'പേടിപ്പെടുത്തുന്ന കാട്ടിലും നമ്മുടെ ഗോസ്റ്റ് ജയിച്ചു!' }
    },
    6: {
      intro: { id: 'l6_intro', en: 'Level 6: Frozen Kingdom! Careful, the ice is super slippery!', ml: 'ലെവൽ ആറ്: ഫ്രോസൺ കിംഗ്ഡം! മഞ്ഞ് വഴുക്കലുള്ളതാണ്, സൂക്ഷിക്കൂ!' },
      complete: { id: 'l6_done', en: 'Ice cold victory in the Frozen Kingdom!', ml: 'തണുത്തുറഞ്ഞ രാജ്യത്ത് കിടിലൻ വിജയം!' }
    },
    7: {
      intro: { id: 'l7_intro', en: 'Level 7: Space Adventure! Leap between planets in low gravity!', ml: 'ലെവൽ ഏഴ്: സ്പേസ് അഡ്വഞ്ചർ! ഗ്രഹങ്ങളിലേക്ക് ചാടൂ, ഉൽക്കകളെ സൂക്ഷിക്കൂ!' },
      complete: { id: 'l7_done', en: 'Out of this world! Cosmic Ghost rules the stars!', ml: 'അത്ഭുതം! നക്ഷത്രങ്ങൾക്കിടയിൽ ഗോസ്റ്റ് തിളങ്ങി!' }
    },
    8: {
      intro: { id: 'l8_intro', en: 'Level 8: Jungle Mystery! Swing across vines and discover secret routes!', ml: 'ലെവൽ എട്ട്: ജംഗിൾ മിസ്റ്ററി! കാട്ടിലൂടെയും രഹസ്യ വഴികളിലൂടെയും മുന്നേറൂ!' },
      complete: { id: 'l8_done', en: 'King of the Jungle Mystery!', ml: 'കാടിന്റെ നിഗൂഢതകൾ നിങ്ങൾ തകർത്തു!' }
    },
    9: {
      intro: { id: 'l9_intro', en: 'Level 9: Treasure Island! Find all three golden keys to open the portal!', ml: 'ലെവൽ ഒൻപത്: ട്രഷർ ഐലൻഡ്! മൂന്ന് സ്വർണ്ണ താക്കോലുകൾ കണ്ടെത്തൂ!' },
      complete: { id: 'l9_done', en: 'All treasure chests unlocked! Shiny gold everywhere!', ml: 'നിധിപ്പെട്ടി തുറന്നു! എല്ലായിടത്തും സ്വർണ്ണം!' }
    },
    10: {
      intro: { id: 'l10_intro', en: 'Level 10: Neon City! Dodge laser beams and fast hover vehicles!', ml: 'ലെവൽ പത്ത്: നിയോൺ സിറ്റി! ലേസർ രശ്മികളും വാഹനങ്ങളും സൂക്ഷിക്കൂ!' },
      complete: { id: 'l10_done', en: 'Halfway there! Neon City shines for you!', ml: 'പകുതി ദൂരം പിന്നിട്ടു! നിയോൺ സിറ്റിയിൽ മിന്നുന്ന വിജയം!' }
    },
    11: {
      intro: { id: 'l11_intro', en: 'Level 11: Sky Castle! Use Ghost Flight across the floating bridges!', ml: 'ലെവൽ പതിനൊന്ന്: സ്കൈ കാസിൽ! ഗോസ്റ്റ് ഫ്ലൈറ്റ് ഉപയോഗിച്ച് പാലങ്ങൾ കടക്കൂ!' },
      complete: { id: 'l11_done', en: 'The Sky Castle salutes the Cosmic Ghost!', ml: 'ആകാശക്കോട്ടയിൽ ഗംഭീര വിജയം!' }
    },
    12: {
      intro: { id: 'l12_intro', en: 'Level 12: Desert Adventure! Step on the glowing pyramid switches!', ml: 'ലെവൽ പന്ത്രണ്ട്: ഡെസേർട്ട് അഡ്വഞ്ചർ! പിരമിഡ് സ്വിച്ചുകൾ പ്രവർത്തിപ്പിക്കൂ!' },
      complete: { id: 'l12_done', en: 'You outsmarted the ancient desert pyramid!', ml: 'മരുഭൂമിയിലെ പിരമിഡ് രഹസ്യം നിങ്ങൾ അഴിച്ചു!' }
    },
    13: {
      intro: { id: 'l13_intro', en: 'Level 13: Mushroom Kingdom! Bounce high on giant glowing mushrooms!', ml: 'ലെവൽ പതിമൂന്ന്: മഷ്റൂം കിംഗ്ഡം! ഭീമൻ കൂണുകളിൽ ഉയരത്തിൽ ചാടൂ!' },
      complete: { id: 'l13_done', en: 'Bouncy and brilliant in Mushroom Kingdom!', ml: 'കൂൺ രാജ്യത്ത് അടിപൊളി ചാട്ടവും വിജയവും!' }
    },
    14: {
      intro: { id: 'l14_intro', en: 'Level 14: Crystal Cave! Match crystal switches to unlock the secret doors!', ml: 'ലെവൽ പതിനാല്: ക്രിസ്റ്റൽ കേവ്! ക്രിസ്റ്റൽ സ്വിച്ചുകൾ അമർത്തി വാതിൽ തുറക്കൂ!' },
      complete: { id: 'l14_done', en: 'Crystal clear brilliance!', ml: 'സ്ഫടിക ഗുഹയിൽ തിളക്കമാർന്ന വിജയം!' }
    },
    15: {
      intro: { id: 'l15_intro', en: 'Level 15: Dragon Valley! Dodge fire dragons and defeat the Dragon Guardian!', ml: 'ലെവൽ പതിനഞ്ച്: ഡ്രാഗൺ വാലി! ഡ്രാഗൺ ഗാർഡിയനെ തോൽപ്പിക്കൂ!' },
      complete: { id: 'l15_done', en: 'Dragon tamed! What a legendary ghost!', ml: 'ഡ്രാഗണെ തോൽപ്പിച്ചു! എന്തൊരു ധീരത!' }
    },
    16: {
      intro: { id: 'l16_intro', en: 'Level 16: Mirror World! Watch out for disappearing mirror platforms!', ml: 'ലെവൽ പതിനാറ്: മിറർ വേൾഡ്! അപ്രത്യക്ഷമാകുന്ന കണ്ണാടി പ്ലാറ്റ്ഫോമുകൾ സൂക്ഷിക്കൂ!' },
      complete: { id: 'l16_done', en: 'Looking sharp in the Mirror World!', ml: 'മിറർ വേൾഡിലും നിങ്ങൾ തിളങ്ങി!' }
    },
    17: {
      intro: { id: 'l17_intro', en: 'Level 17: Rainbow Falls! Ride the rainbow mist past flying obstacles!', ml: 'ലെവൽ പതിനേഴ്: റെയിൻബോ ഫാൾസ്! മഴവില്ല് വെള്ളച്ചാട്ടത്തിലൂടെ പറക്കൂ!' },
      complete: { id: 'l17_done', en: 'Pure rainbow magic at Rainbow Falls!', ml: 'റെയിൻബോ ഫാൾസിൽ മനോഹരമായ വിജയം!' }
    },
    18: {
      intro: { id: 'l18_intro', en: 'Level 18: Shadow World! Stay in the light and survive the shadow monsters!', ml: 'ലെവൽ പതിനെട്ട്: ഷാഡോ വേൾഡ്! ഇരുട്ടിലെ നിഴൽ രാക്ഷസന്മാരെ സൂക്ഷിക്കൂ!' },
      complete: { id: 'l18_done', en: 'Light always beats the shadows!', ml: 'വെളിച്ചം എപ്പോഴും ഇരുട്ടിനെ തോൽപ്പിക്കുന്നു!' }
    },
    19: {
      intro: { id: 'l19_intro', en: 'Level 19: Cosmic Boss Battle! Collect power orbs and strike the Void Titan!', ml: 'ലെവൽ പത്തൊൻപത്: കോസ്മിക് ബോസ് ബാറ്റിൽ! വോയിഡ് ടൈറ്റനെ ആക്രമിക്കൂ!' },
      complete: { id: 'l19_done', en: 'The Void Titan is defeated! One final world remains!', ml: 'വോയിഡ് ടൈറ്റനെ തോൽപ്പിച്ചു! ഇനി അവസാനത്തെ പോരാട്ടം!' }
    },
    20: {
      intro: { id: 'l20_intro', en: 'Level 20: Ultimate Rainbow Galaxy! Defeat the Dark Overlord and restore the Rainbow Crystal!', ml: 'ലെവൽ ഇരുപത്: അൾട്ടിമേറ്റ് റെയിൻബോ ഗാലക്സി! അവസാന ബോസിനെ തോൽപ്പിച്ച് ക്രിസ്റ്റൽ വീണ്ടെടുക്കൂ!' },
      complete: { id: 'l20_done', en: 'YOU SAVED THE RAINBOW GALAXY! Party time!', ml: 'നിങ്ങൾ റെയിൻബോ ഗാലക്സിയെ രക്ഷിച്ചു! ആഘോഷിക്കാം!' }
    }
  }
};

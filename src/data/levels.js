// Complete data definitions for all 20 playable levels in Cosmic Ghost - Rainbow Adventure

export const POWERS = {
  dash: {
    id: 'dash',
    unlockLevel: 1,
    key: '1 / E',
    cooldown: 2.2,
    duration: 0.28,
    color: '#ff66d9',
    icon: '🌈',
    name: { en: 'Rainbow Dash', ml: 'റെയിൻബോ ഡാഷ്' },
    desc: { en: 'Zoom forward with a rainbow burst!', ml: 'മഴവില്ല് വേഗതയിൽ മുന്നോട്ട് കുതിക്കൂ!' }
  },
  superJump: {
    id: 'superJump',
    unlockLevel: 3,
    key: '2 / Q',
    cooldown: 3.5,
    duration: 0.4,
    color: '#ffd166',
    icon: '🚀',
    name: { en: 'Super Jump', ml: 'സൂപ്പർ ജമ്പ്' },
    desc: { en: 'Launch sky-high with a golden shockwave!', ml: 'ആകാശത്തോളം ഉയരത്തിൽ ചാടൂ!' }
  },
  shield: {
    id: 'shield',
    unlockLevel: 5,
    key: '3 / R',
    cooldown: 9.0,
    duration: 4.5,
    color: '#00f5d4',
    icon: '🛡️',
    name: { en: 'Magical Shield', ml: 'മാജിക്കൽ ഷീൽഡ്' },
    desc: { en: 'Block enemy hits and hazards!', ml: 'ശത്രുക്കളുടെ ആക്രമണം തടയൂ!' }
  },
  magnet: {
    id: 'magnet',
    unlockLevel: 8,
    key: '4 / F',
    cooldown: 8.5,
    duration: 5.5,
    color: '#ffc300',
    icon: '🧲',
    name: { en: 'Star Magnet', ml: 'സ്റ്റാർ മാഗ്നറ്റ്' },
    desc: { en: 'Pull nearby coins and stars to you!', ml: 'അടുത്തുള്ള നാണയങ്ങളും സ്റ്റാറുകളും ആകർഷിക്കൂ!' }
  },
  flight: {
    id: 'flight',
    unlockLevel: 11,
    key: '5 / G',
    cooldown: 10.0,
    duration: 4.0,
    color: '#9b5de5',
    icon: '✨',
    name: { en: 'Ghost Flight', ml: 'ഗോസ്റ്റ് ഫ്ലൈറ്റ്' },
    desc: { en: 'Float and fly freely through the air!', ml: 'വായുവിലൂടെ സ്വതന്ത്രമായി പറക്കൂ!' }
  }
};

// Helper to build a coin arc between two points
function coinLine(x1, y1, z1, x2, y2, z2, count = 4) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    list.push({
      x: x1 + (x2 - x1) * t,
      y: y1 + (y2 - y1) * t,
      z: z1 + (z2 - z1) * t
    });
  }
  return list;
}

export const LEVELS = [
  // 1. Rainbow Cloud World
  {
    id: 1,
    theme: 'cloud',
    musicTheme: 'rainbow',
    unlockPower: 'dash',
    name: { en: 'Rainbow Cloud World', ml: 'റെയിൻബോ ക്ലൗഡ് വേൾഡ്' },
    subtitle: { en: 'Jump across fluffy clouds & collect stars', ml: 'മേഘങ്ങളിലൂടെ ചാടി നക്ഷത്രങ്ങൾ ശേഖരിക്കൂ' },
    objective: { en: 'Reach the Rainbow Portal!', ml: 'റെയിൻബോ പോർട്ടലിൽ എത്തൂ!' },
    skyTop: '#241468',
    skyBottom: '#ff7eb9',
    fogColor: '#8d6ee6',
    fogDensity: 0.008,
    ambientColor: '#ffffff',
    sunColor: '#fff5d6',
    accentColor: '#ff70d9',
    physics: { gravity: 28, moveSpeed: 9.5, jumpForce: 13.5, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'cloud', color: '#ffffff' },
      { x: 0, y: 0.8, z: -8, w: 5, h: 1.1, d: 5, type: 'cloud', color: '#fff0f7' },
      { x: -3.5, y: 1.6, z: -15.5, w: 4.8, h: 1.1, d: 4.8, type: 'rainbow', color: '#ff9f1c' },
      { x: 2.5, y: 2.3, z: -23, w: 5, h: 1.1, d: 5, type: 'cloud', color: '#ffffff' },
      { x: 2.5, y: 2.8, z: -31, w: 5.5, h: 1.1, d: 5.5, type: 'rainbow', color: '#2ec4b6', checkpoint: true },
      { x: -2, y: 3.4, z: -39, w: 4.6, h: 1.1, d: 4.6, type: 'moving', moveAxis: 'x', moveRange: 3, moveSpeed: 1.4, color: '#a0c4ff' },
      { x: 0, y: 4.0, z: -47, w: 5.5, h: 1.1, d: 5.5, type: 'cloud', color: '#ffffff' },
      { x: 0, y: 4.6, z: -56, w: 8, h: 1.4, d: 8, type: 'rainbow', color: '#ff66d9' }
    ],
    stars: [
      { x: -3.5, y: 3.4, z: -15.5 },
      { x: 2.5, y: 4.6, z: -31 },
      { x: 0, y: 5.8, z: -47 }
    ],
    coins: [
      ...coinLine(0, 1.8, -3.5, 0, 2.4, -7.5, 3),
      ...coinLine(-2, 3.0, -11.5, -3.5, 3.2, -14.5, 3),
      ...coinLine(0, 3.5, -19, 2.5, 3.9, -22, 3),
      ...coinLine(2.5, 4.4, -26, 2.5, 4.4, -29.5, 3),
      ...coinLine(-1, 5.2, -41, 0, 5.6, -45, 3)
    ],
    enemies: [
      { x: 2.5, y: 3.5, z: -23, type: 'slime', patrolRange: 1.8, speed: 1.8, color: '#ff4b6e' }
    ],
    portalPos: { x: 0, y: 5.5, z: -56.5 }
  },

  // 2. Candy Forest
  {
    id: 2,
    theme: 'candy',
    musicTheme: 'candy',
    name: { en: 'Candy Forest', ml: 'കാൻഡി ഫോറസ്റ്റ്' },
    subtitle: { en: 'Avoid candy traps and moving platforms', ml: 'മധുരമുള്ള കെണികളും നീങ്ങുന്ന പ്ലാറ്റ്ഫോമുകളും ശ്രദ്ധിക്കൂ' },
    objective: { en: 'Dodge traps & reach the Sugar Portal!', ml: 'കെണികൾ ഒഴിവാക്കി പോർട്ടലിൽ എത്തൂ!' },
    skyTop: '#ff69b4',
    skyBottom: '#ffe5ec',
    fogColor: '#ffb3c6',
    fogDensity: 0.009,
    ambientColor: '#fff0f5',
    sunColor: '#fff3b0',
    accentColor: '#ff4d6d',
    physics: { gravity: 29, moveSpeed: 9.6, jumpForce: 13.6, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'candy', color: '#ff85a1' },
      { x: 0, y: 0.6, z: -8.5, w: 5.2, h: 1.1, d: 5.5, type: 'candy', color: '#fbb1bd' },
      { x: 4, y: 1.3, z: -16, w: 4.5, h: 1.0, d: 4.5, type: 'moving', moveAxis: 'x', moveRange: 3.2, moveSpeed: 1.8, color: '#ffcad4' },
      { x: 0, y: 2.0, z: -24, w: 6, h: 1.2, d: 6, type: 'candy', color: '#f72585', checkpoint: true },
      { x: -4.2, y: 2.6, z: -32, w: 4.5, h: 1.0, d: 4.5, type: 'moving', moveAxis: 'z', moveRange: 2.5, moveSpeed: 1.7, color: '#72efdd' },
      { x: 1, y: 3.3, z: -40, w: 5.5, h: 1.2, d: 6, type: 'candy', color: '#ff85a1' },
      { x: 1, y: 4.1, z: -48.5, w: 4.6, h: 1.0, d: 4.6, type: 'moving', moveAxis: 'y', moveRange: 1.4, moveSpeed: 1.9, color: '#ffd166' },
      { x: 0, y: 4.8, z: -57, w: 8, h: 1.4, d: 8, type: 'candy', color: '#b5179e' }
    ],
    stars: [
      { x: 4, y: 3.2, z: -16 },
      { x: -4.2, y: 4.3, z: -32 },
      { x: 1, y: 5.2, z: -40 }
    ],
    coins: [
      ...coinLine(0, 1.8, -3, 0, 2.2, -7.5, 4),
      ...coinLine(0, 3.6, -21, 0, 3.6, -26, 4),
      ...coinLine(-2, 4.4, -35, 1, 5.0, -39, 4),
      ...coinLine(1, 6.2, -45, 0, 6.5, -53, 4)
    ],
    enemies: [
      { x: 0, y: 1.3, z: -8.5, type: 'candyTrap', patrolRange: 1.8, speed: 2.1, color: '#d00000' },
      { x: 0, y: 2.7, z: -24, type: 'slime', patrolRange: 2.2, speed: 2.3, color: '#9d4edd' },
      { x: 1, y: 4.0, z: -40, type: 'candyTrap', patrolRange: 2.0, speed: 2.5, color: '#ff006e' }
    ],
    portalPos: { x: 0, y: 5.7, z: -57.5 }
  },

  // 3. Underwater World
  {
    id: 3,
    theme: 'underwater',
    musicTheme: 'ocean',
    unlockPower: 'superJump',
    name: { en: 'Underwater World', ml: 'അണ്ടർവാട്ടർ വേൾഡ്' },
    subtitle: { en: 'Swim & avoid sea creatures for pearls', ml: 'കടൽ ജീവികളെ ഒഴിവാക്കി നീന്തി നിധി ശേഖരിക്കൂ' },
    objective: { en: 'Swim to the Deep Sea Portal!', ml: 'ആഴക്കടൽ പോർട്ടലിൽ എത്തൂ!' },
    skyTop: '#023e8a',
    skyBottom: '#48cae4',
    fogColor: '#0077b6',
    fogDensity: 0.014,
    ambientColor: '#90e0ef',
    sunColor: '#caf0f8',
    accentColor: '#00f5d4',
    physics: { gravity: 12, moveSpeed: 8.8, jumpForce: 10.5, friction: 0.88, swimMode: true },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7.5, h: 1.2, d: 7.5, type: 'coral', color: '#ff758f' },
      { x: 0, y: 1.2, z: -8.5, w: 5.5, h: 1.0, d: 5.5, type: 'coral', color: '#48cae4' },
      { x: -4.5, y: 2.5, z: -17, w: 5, h: 1.0, d: 5, type: 'coral', color: '#00f5d4' },
      { x: 2, y: 1.8, z: -25.5, w: 6, h: 1.2, d: 6, type: 'coral', color: '#ff9e00', checkpoint: true },
      { x: 4.5, y: 3.4, z: -34, w: 4.8, h: 1.0, d: 4.8, type: 'moving', moveAxis: 'y', moveRange: 1.8, moveSpeed: 1.5, color: '#90e0ef' },
      { x: -1, y: 4.0, z: -42.5, w: 5.5, h: 1.0, d: 5.5, type: 'coral', color: '#72efdd' },
      { x: 0, y: 4.5, z: -52, w: 8, h: 1.4, d: 8, type: 'coral', color: '#4cc9f0' }
    ],
    stars: [
      { x: -4.5, y: 4.4, z: -17 },
      { x: 4.5, y: 5.8, z: -34 },
      { x: -1, y: 6.0, z: -42.5 }
    ],
    coins: [
      ...coinLine(0, 2.2, -3.5, 0, 3.0, -8, 4),
      ...coinLine(-1.5, 3.6, -12, -4.5, 4.0, -16, 4),
      ...coinLine(2, 3.6, -24, 4, 4.6, -32, 4),
      ...coinLine(-1, 5.8, -42, 0, 6.2, -50, 4)
    ],
    enemies: [
      { x: 0, y: 2.8, z: -12, type: 'jellyfish', patrolRange: 3.5, speed: 2.0, color: '#ff5d8f' },
      { x: 2, y: 3.2, z: -25.5, type: 'puffer', patrolRange: 2.4, speed: 2.2, color: '#ffd166' },
      { x: -1, y: 5.4, z: -42.5, type: 'jellyfish', patrolRange: 3.2, speed: 2.4, color: '#c77dff' }
    ],
    portalPos: { x: 0, y: 5.5, z: -52.5 }
  },

  // 4. Lava Mountain
  {
    id: 4,
    theme: 'lava',
    musicTheme: 'lava',
    name: { en: 'Lava Mountain', ml: 'ലാവ മൗണ്ടൻ' },
    subtitle: { en: 'Escape molten lava and falling rocks', ml: 'തിളക്കുന്ന ലാവയും വീഴുന്ന പാറകളും ഒഴിവാക്കൂ' },
    objective: { en: 'Climb past the Volcano Portal!', ml: 'അഗ്നിപർവ്വത പോർട്ടലിൽ എത്തൂ!' },
    skyTop: '#2b0909',
    skyBottom: '#ff4800',
    fogColor: '#661408',
    fogDensity: 0.011,
    ambientColor: '#ffb599',
    sunColor: '#ff7b00',
    accentColor: '#ff5400',
    physics: { gravity: 30, moveSpeed: 9.8, jumpForce: 13.8, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'basalt', color: '#3c2a2e' },
      { x: 0, y: 0.9, z: -8, w: 5, h: 1.1, d: 5, type: 'basalt', color: '#4a3034' },
      { x: 3.5, y: 1.8, z: -16, w: 4.5, h: 1.0, d: 4.5, type: 'moving', moveAxis: 'x', moveRange: 2.8, moveSpeed: 2.0, color: '#5c3438' },
      { x: 0, y: 2.6, z: -24.5, w: 6, h: 1.2, d: 6, type: 'basalt', color: '#3c2a2e', checkpoint: true },
      { x: -3.5, y: 3.6, z: -33, w: 4.8, h: 1.1, d: 4.8, type: 'basalt', color: '#4a3034' },
      { x: 2.2, y: 4.5, z: -41, w: 4.8, h: 1.1, d: 4.8, type: 'moving', moveAxis: 'z', moveRange: 2.4, moveSpeed: 2.1, color: '#6b3226' },
      { x: 0, y: 5.5, z: -50, w: 5.5, h: 1.2, d: 5.5, type: 'basalt', color: '#3c2a2e' },
      { x: 0, y: 6.2, z: -59, w: 8, h: 1.4, d: 8, type: 'basalt', color: '#591d1d' }
    ],
    stars: [
      { x: 3.5, y: 3.6, z: -16 },
      { x: -3.5, y: 5.4, z: -33 },
      { x: 0, y: 7.4, z: -50 }
    ],
    coins: [
      ...coinLine(0, 2.0, -3.5, 0, 2.6, -7.5, 3),
      ...coinLine(0, 4.2, -23, -3.5, 5.0, -32, 4),
      ...coinLine(-2, 5.5, -36, 2.2, 6.2, -40, 4),
      ...coinLine(1, 7.0, -45, 0, 7.5, -56, 4)
    ],
    enemies: [
      { x: 0, y: 12, z: -15, type: 'fallingRock', patrolRange: 4, speed: 5.8, color: '#ff5400' },
      { x: 0, y: 3.4, z: -24.5, type: 'fireImp', patrolRange: 2.2, speed: 2.5, color: '#ff6d00' },
      { x: -2, y: 13, z: -35, type: 'fallingRock', patrolRange: 4, speed: 6.2, color: '#ff5400' },
      { x: 0, y: 14, z: -50, type: 'fallingRock', patrolRange: 3.5, speed: 6.5, color: '#ff9e00' }
    ],
    hazardFloorY: -2.2,
    hazardFloorColor: '#ff4500',
    portalPos: { x: 0, y: 7.2, z: -59.5 }
  },

  // 5. Haunted Forest
  {
    id: 5,
    theme: 'haunted',
    musicTheme: 'spooky',
    unlockPower: 'shield',
    name: { en: 'Haunted Forest', ml: 'ഹോണ്ടഡ് ഫോറസ്റ്റ്' },
    subtitle: { en: 'Avoid spooky enemies & find hidden paths', ml: 'പേടിപ്പെടുത്തുന്ന ശത്രുക്കളെ ഒഴിവാക്കി രഹസ്യ വഴികൾ കണ്ടെത്തൂ' },
    objective: { en: 'Find the hidden path & escape the woods!', ml: 'രഹസ്യ വഴിയിലൂടെ പുറത്തുകടക്കൂ!' },
    skyTop: '#0d061f',
    skyBottom: '#3c166b',
    fogColor: '#1f0d3d',
    fogDensity: 0.015,
    ambientColor: '#c7a4ff',
    sunColor: '#e0aaff',
    accentColor: '#9d4edd',
    physics: { gravity: 29, moveSpeed: 9.8, jumpForce: 13.7, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'spooky', color: '#2b193d' },
      { x: 0, y: 0.7, z: -8.5, w: 5, h: 1.1, d: 5, type: 'spooky', color: '#392252' },
      { x: -4.5, y: 1.4, z: -16.5, w: 4.5, h: 1.1, d: 4.5, type: 'spooky', color: '#452963' },
      // Hidden side path to the right!
      { x: 5.5, y: 1.5, z: -16.5, w: 4.2, h: 1.0, d: 4.2, type: 'secret', color: '#7b2cbf' },
      { x: 6.5, y: 2.3, z: -24.5, w: 4.2, h: 1.0, d: 4.2, type: 'secret', color: '#9d4edd' },
      // Main path continues
      { x: 0, y: 2.1, z: -25, w: 6, h: 1.2, d: 6, type: 'spooky', color: '#2b193d', checkpoint: true },
      { x: 0, y: 3.0, z: -33.5, w: 4.6, h: 1.0, d: 4.6, type: 'moving', moveAxis: 'x', moveRange: 3.5, moveSpeed: 2.0, color: '#5a189a' },
      { x: -3, y: 3.8, z: -42, w: 5.2, h: 1.1, d: 5.2, type: 'spooky', color: '#392252' },
      { x: 0, y: 4.6, z: -51, w: 8, h: 1.4, d: 8, type: 'spooky', color: '#480ca8' }
    ],
    stars: [
      { x: -4.5, y: 3.2, z: -16.5 },
      { x: 6.5, y: 4.2, z: -24.5 }, // Hidden path bonus star!
      { x: -3, y: 5.6, z: -42 }
    ],
    coins: [
      ...coinLine(0, 1.9, -3.5, 0, 2.3, -7.5, 3),
      ...coinLine(2.5, 2.9, -12, 5.5, 3.0, -16.5, 3), // Hints toward hidden path!
      ...coinLine(0, 3.6, -24, 0, 4.4, -32, 4),
      ...coinLine(-1.5, 5.4, -44, 0, 6.0, -49, 4)
    ],
    enemies: [
      { x: -4.5, y: 2.3, z: -16.5, type: 'wraith', patrolRange: 1.8, speed: 2.2, color: '#c77dff' },
      { x: 0, y: 3.0, z: -25, type: 'wraith', patrolRange: 2.4, speed: 2.6, color: '#ff4d6d' },
      { x: -3, y: 4.8, z: -42, type: 'wraith', patrolRange: 2.1, speed: 2.7, color: '#b5179e' }
    ],
    portalPos: { x: 0, y: 5.6, z: -51.5 }
  },

  // 6. Frozen Kingdom
  {
    id: 6,
    theme: 'frozen',
    musicTheme: 'ice',
    name: { en: 'Frozen Kingdom', ml: 'ഫ്രോസൺ കിംഗ്ഡം' },
    subtitle: { en: 'Slide on ice and escape snowstorms', ml: 'മഞ്ഞിൽ തെന്നി നീങ്ങി കൊടുങ്കാറ്റിനെ മറികടക്കൂ' },
    objective: { en: 'Brave the ice & enter the Frost Portal!', ml: 'മഞ്ഞുമല കടന്ന് ഫ്രോസ്റ്റ് പോർട്ടലിൽ എത്തൂ!' },
    skyTop: '#03045e',
    skyBottom: '#caf0f8',
    fogColor: '#ade8f4',
    fogDensity: 0.011,
    ambientColor: '#e0fbfc',
    sunColor: '#ffffff',
    accentColor: '#00b4d8',
    physics: { gravity: 29, moveSpeed: 10.2, jumpForce: 13.8, friction: 0.96, windX: 1.6 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'ice', color: '#90e0ef' },
      { x: 0, y: 0.6, z: -8.5, w: 5.8, h: 1.1, d: 6, type: 'ice', color: '#caf0f8' },
      { x: -4, y: 1.4, z: -16.5, w: 5.2, h: 1.1, d: 5.2, type: 'ice', color: '#48cae4' },
      { x: 2, y: 2.1, z: -24.5, w: 6, h: 1.2, d: 6, type: 'ice', color: '#90e0ef', checkpoint: true },
      { x: 2, y: 2.9, z: -33, w: 4.8, h: 1.0, d: 4.8, type: 'moving', moveAxis: 'x', moveRange: 3.4, moveSpeed: 2.1, color: '#ade8f4' },
      { x: -2.5, y: 3.6, z: -41.5, w: 5.4, h: 1.1, d: 5.4, type: 'ice', color: '#caf0f8' },
      { x: 0, y: 4.4, z: -50, w: 5, h: 1.1, d: 5, type: 'ice', color: '#48cae4' },
      { x: 0, y: 5.0, z: -59, w: 8, h: 1.4, d: 8, type: 'ice', color: '#00b4d8' }
    ],
    stars: [
      { x: -4, y: 3.2, z: -16.5 },
      { x: 2, y: 4.6, z: -33 },
      { x: -2.5, y: 5.4, z: -41.5 }
    ],
    coins: [
      ...coinLine(0, 1.8, -3, 0, 2.2, -8, 4),
      ...coinLine(-2, 3.0, -12, -4, 3.2, -16, 3),
      ...coinLine(2, 3.8, -24, 2, 4.4, -31, 4),
      ...coinLine(-1.5, 5.2, -45, 0, 6.2, -55, 4)
    ],
    enemies: [
      { x: 0, y: 1.5, z: -8.5, type: 'iceGolem', patrolRange: 2.2, speed: 2.4, color: '#0077b6' },
      { x: 2, y: 3.0, z: -24.5, type: 'iceGolem', patrolRange: 2.4, speed: 2.6, color: '#023e8a' },
      { x: -2.5, y: 4.5, z: -41.5, type: 'iceGolem', patrolRange: 2.1, speed: 2.8, color: '#0096c7' }
    ],
    portalPos: { x: 0, y: 6.0, z: -59.5 }
  },

  // 7. Space Adventure
  {
    id: 7,
    theme: 'space',
    musicTheme: 'space',
    name: { en: 'Space Adventure', ml: 'സ്പേസ് അഡ്വഞ്ചർ' },
    subtitle: { en: 'Jump between planets & dodge asteroids', ml: 'ഗ്രഹങ്ങളിലേക്ക് ചാടി ഉൽക്കകളെ ഒഴിവാക്കൂ' },
    objective: { en: 'Leap across the cosmos to the Warp Gate!', ml: 'ഗ്രഹങ്ങൾ കടന്ന് വാർപ്പ് ഗേറ്റിൽ എത്തൂ!' },
    skyTop: '#03001c',
    skyBottom: '#301e67',
    fogColor: '#110633',
    fogDensity: 0.007,
    ambientColor: '#d0bfff',
    sunColor: '#fff0f6',
    accentColor: '#7209b7',
    physics: { gravity: 15, moveSpeed: 9.8, jumpForce: 11.8, friction: 0.87, lowGravity: true },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.4, d: 7, type: 'planet', color: '#5e60ce' },
      { x: -3.5, y: 1.6, z: -9.5, w: 5.2, h: 1.4, d: 5.2, type: 'planet', color: '#4ea8de' },
      { x: 3.5, y: 2.8, z: -18.5, w: 5.2, h: 1.4, d: 5.2, type: 'planet', color: '#f72585' },
      { x: 0, y: 3.8, z: -28, w: 6, h: 1.5, d: 6, type: 'planet', color: '#7209b7', checkpoint: true },
      { x: -4, y: 5.0, z: -37.5, w: 4.8, h: 1.2, d: 4.8, type: 'moving', moveAxis: 'x', moveRange: 3.2, moveSpeed: 1.9, color: '#4cc9f0' },
      { x: 3, y: 6.0, z: -47, w: 5.2, h: 1.4, d: 5.2, type: 'planet', color: '#ff9f1c' },
      { x: 0, y: 7.0, z: -57, w: 8, h: 1.6, d: 8, type: 'planet', color: '#3a0ca3' }
    ],
    stars: [
      { x: -3.5, y: 3.5, z: -9.5 },
      { x: 3.5, y: 4.8, z: -18.5 },
      { x: 3, y: 8.0, z: -47 }
    ],
    coins: [
      ...coinLine(0, 2.2, -3.5, -3.5, 3.2, -8.5, 4),
      ...coinLine(-1, 4.0, -13, 3.5, 4.8, -17.5, 4),
      ...coinLine(0, 5.8, -28, -3, 6.8, -36, 4),
      ...coinLine(1.5, 7.6, -49, 0, 8.6, -55, 4)
    ],
    enemies: [
      { x: 0, y: 3.6, z: -14, type: 'asteroid', patrolRange: 4.5, speed: 3.0, color: '#8d99ae' },
      { x: 0, y: 5.2, z: -28, type: 'alien', patrolRange: 2.4, speed: 2.5, color: '#06d6a0' },
      { x: 0, y: 7.4, z: -42, type: 'asteroid', patrolRange: 4.8, speed: 3.3, color: '#ef476f' }
    ],
    portalPos: { x: 0, y: 8.2, z: -57.5 }
  },

  // 8. Jungle Mystery
  {
    id: 8,
    theme: 'jungle',
    musicTheme: 'jungle',
    unlockPower: 'magnet',
    name: { en: 'Jungle Mystery', ml: 'ജംഗിൾ മിസ്റ്ററി' },
    subtitle: { en: 'Navigate jungle obstacles & hidden routes', ml: 'കാട്ടിലെ തടസ്സങ്ങളും രഹസ്യ വഴികളും മറികടക്കൂ' },
    objective: { en: 'Reach the Ancient Temple Portal!', ml: 'പുരാതന ക്ഷേത്ര പോർട്ടലിൽ എത്തൂ!' },
    skyTop: '#081c15',
    skyBottom: '#52b788',
    fogColor: '#1b4332',
    fogDensity: 0.011,
    ambientColor: '#b7e4c7',
    sunColor: '#ffe169',
    accentColor: '#52b788',
    physics: { gravity: 29, moveSpeed: 10.0, jumpForce: 13.8, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'jungle', color: '#2d6a4f' },
      { x: 0, y: 0.8, z: -8.5, w: 5.2, h: 1.1, d: 5.2, type: 'jungle', color: '#40916c' },
      { x: 4, y: 1.5, z: -16.5, w: 4.6, h: 1.0, d: 4.6, type: 'moving', moveAxis: 'z', moveRange: 2.5, moveSpeed: 2.0, color: '#74c69d' },
      // Secret high temple route
      { x: -5.5, y: 2.2, z: -16.5, w: 4.4, h: 1.1, d: 4.4, type: 'secret', color: '#b5838d' },
      { x: -5.5, y: 3.2, z: -25, w: 4.4, h: 1.1, d: 4.4, type: 'secret', color: '#e5989b' },
      // Main path
      { x: 0, y: 2.2, z: -25, w: 6, h: 1.2, d: 6, type: 'jungle', color: '#2d6a4f', checkpoint: true },
      { x: 0, y: 3.2, z: -34, w: 4.8, h: 1.0, d: 4.8, type: 'moving', moveAxis: 'x', moveRange: 3.6, moveSpeed: 2.2, color: '#52b788' },
      { x: 3.5, y: 4.0, z: -42.5, w: 5.2, h: 1.1, d: 5.2, type: 'jungle', color: '#40916c' },
      { x: 0, y: 4.8, z: -51.5, w: 8, h: 1.4, d: 8, type: 'jungle', color: '#1b4332' }
    ],
    stars: [
      { x: 4, y: 3.3, z: -16.5 },
      { x: -5.5, y: 5.0, z: -25 },
      { x: 3.5, y: 5.8, z: -42.5 }
    ],
    coins: [
      ...coinLine(0, 2.0, -3.5, 0, 2.4, -7.5, 3),
      ...coinLine(-2.5, 3.0, -12, -5.5, 3.6, -16, 3),
      ...coinLine(0, 3.8, -24, 0, 4.8, -33, 4),
      ...coinLine(2, 5.4, -44, 0, 6.2, -50, 4)
    ],
    enemies: [
      { x: 0, y: 1.6, z: -8.5, type: 'slime', patrolRange: 2.0, speed: 2.5, color: '#ffb703' },
      { x: 0, y: 3.0, z: -25, type: 'jungleBug', patrolRange: 2.5, speed: 2.8, color: '#fb8500' },
      { x: 3.5, y: 4.8, z: -42.5, type: 'jungleBug', patrolRange: 2.2, speed: 3.0, color: '#d62828' }
    ],
    portalPos: { x: 0, y: 5.8, z: -52 }
  },

  // 9. Treasure Island
  {
    id: 9,
    theme: 'island',
    musicTheme: 'island',
    mechanic: 'keys3',
    keysRequired: 3,
    name: { en: 'Treasure Island', ml: 'ട്രഷർ ഐലൻഡ്' },
    subtitle: { en: 'Find 3 keys, unlock chests & collect gold', ml: 'മൂന്ന് താക്കോലുകൾ കണ്ടെത്തി നിധിപ്പെട്ടി തുറക്കൂ' },
    objective: { en: 'Collect 3 Golden Keys to unlock the Portal!', ml: 'പോർട്ടൽ തുറക്കാൻ 3 സ്വർണ്ണ താക്കോലുകൾ ശേഖരിക്കൂ!' },
    skyTop: '#0077b6',
    skyBottom: '#ffd166',
    fogColor: '#90e0ef',
    fogDensity: 0.007,
    ambientColor: '#fff8e7',
    sunColor: '#ffd166',
    accentColor: '#ffb703',
    physics: { gravity: 29, moveSpeed: 10.0, jumpForce: 13.8, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 8, h: 1.2, d: 8, type: 'sand', color: '#f4d35e' },
      { x: -6, y: 0.8, z: -8, w: 5.5, h: 1.2, d: 5.5, type: 'sand', color: '#ee964b' },
      { x: 6, y: 0.8, z: -8, w: 5.5, h: 1.2, d: 5.5, type: 'sand', color: '#ee964b' },
      { x: 0, y: 1.4, z: -15, w: 6.5, h: 1.2, d: 6.5, type: 'sand', color: '#f4d35e', checkpoint: true },
      { x: -5, y: 2.2, z: -24, w: 5, h: 1.1, d: 5, type: 'wood', color: '#bc6c25' },
      { x: 5, y: 2.2, z: -24, w: 5, h: 1.1, d: 5, type: 'wood', color: '#bc6c25' },
      { x: 0, y: 2.8, z: -33, w: 6.5, h: 1.2, d: 6.5, type: 'sand', color: '#f4d35e' },
      { x: 0, y: 3.6, z: -43, w: 8.5, h: 1.4, d: 8.5, type: 'wood', color: '#9c6644' }
    ],
    keys: [
      { x: -6, y: 2.3, z: -8, color: '#ffd700' },
      { x: 6, y: 2.3, z: -8, color: '#ffd700' },
      { x: 0, y: 4.3, z: -33, color: '#ffd700' }
    ],
    stars: [
      { x: -5, y: 3.9, z: -24 },
      { x: 5, y: 3.9, z: -24 },
      { x: 0, y: 4.8, z: -15 }
    ],
    coins: [
      ...coinLine(-1.5, 1.8, -3, -5.5, 2.2, -7.5, 3),
      ...coinLine(1.5, 1.8, -3, 5.5, 2.2, -7.5, 3),
      ...coinLine(0, 3.0, -14, 0, 4.2, -31, 5),
      ...coinLine(0, 4.8, -36, 0, 5.2, -41, 4)
    ],
    enemies: [
      { x: 0, y: 2.2, z: -15, type: 'crab', patrolRange: 2.4, speed: 2.5, color: '#e63946' },
      { x: -5, y: 3.0, z: -24, type: 'crab', patrolRange: 2.0, speed: 2.7, color: '#e63946' },
      { x: 0, y: 3.6, z: -33, type: 'crab', patrolRange: 2.6, speed: 2.9, color: '#d90429' }
    ],
    portalPos: { x: 0, y: 4.8, z: -43.5 }
  },

  // 10. Neon City
  {
    id: 10,
    theme: 'neon',
    musicTheme: 'neon',
    name: { en: 'Neon City', ml: 'നിയോൺ സിറ്റി' },
    subtitle: { en: 'Avoid laser beams & moving vehicles', ml: 'ലേസർ രശ്മികളും വാഹനങ്ങളും സൂക്ഷിക്കൂ' },
    objective: { en: 'Cross the Cyber Skyline to the Neon Portal!', ml: 'നിയോൺ നഗരം കടന്ന് പോർട്ടലിൽ എത്തൂ!' },
    skyTop: '#050517',
    skyBottom: '#240046',
    fogColor: '#10002b',
    fogDensity: 0.009,
    ambientColor: '#90f1ef',
    sunColor: '#00f5d4',
    accentColor: '#00f5d4',
    physics: { gravity: 30, moveSpeed: 10.4, jumpForce: 14.0, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'neon', color: '#1b1b3a' },
      { x: 0, y: 0.7, z: -9, w: 6, h: 1.1, d: 7, type: 'neon', color: '#272643' },
      { x: 0, y: 1.4, z: -18, w: 5.5, h: 1.1, d: 6, type: 'moving', moveAxis: 'x', moveRange: 4, moveSpeed: 2.2, color: '#3c096c' },
      { x: 0, y: 2.1, z: -27, w: 7, h: 1.2, d: 7, type: 'neon', color: '#1b1b3a', checkpoint: true },
      { x: -3.5, y: 2.9, z: -36, w: 5.5, h: 1.1, d: 6, type: 'neon', color: '#272643' },
      { x: 3.5, y: 3.6, z: -44.5, w: 5.5, h: 1.1, d: 6, type: 'neon', color: '#272643' },
      { x: 0, y: 4.4, z: -54, w: 8.5, h: 1.4, d: 8.5, type: 'neon', color: '#10002b' }
    ],
    stars: [
      { x: 0, y: 2.6, z: -9 },
      { x: -3.5, y: 4.8, z: -36 },
      { x: 3.5, y: 5.5, z: -44.5 }
    ],
    coins: [
      ...coinLine(0, 2.0, -3.5, 0, 2.2, -12, 4),
      ...coinLine(0, 3.6, -24, 0, 3.6, -30, 4),
      ...coinLine(-3.5, 4.4, -34, 3.5, 5.1, -43, 5),
      ...coinLine(1.5, 5.4, -48, 0, 5.8, -52, 3)
    ],
    enemies: [
      { x: 0, y: 2.0, z: -9, type: 'laser', patrolRange: 2.5, speed: 2.2, color: '#ff007f' },
      { x: 0, y: 3.0, z: -27, type: 'hoverCar', patrolRange: 4.5, speed: 4.2, color: '#00f5d4' },
      { x: -3.5, y: 4.0, z: -36, type: 'laser', patrolRange: 2.2, speed: 2.6, color: '#ff007f' },
      { x: 3.5, y: 4.5, z: -44.5, type: 'hoverCar', patrolRange: 4.0, speed: 4.4, color: '#ffd166' }
    ],
    portalPos: { x: 0, y: 5.4, z: -54.5 }
  },

  // 11. Sky Castle
  {
    id: 11,
    theme: 'skycastle',
    musicTheme: 'castle',
    unlockPower: 'flight',
    name: { en: 'Sky Castle', ml: 'സ്കൈ കാസിൽ' },
    subtitle: { en: 'Cross floating bridges & flying platforms', ml: 'പറക്കുന്ന പാലങ്ങളും കോട്ടകളും കടക്കൂ' },
    objective: { en: 'Fly across the Royal Bridges to the Castle Gate!', ml: 'രാജകീയ പാലങ്ങൾ കടന്ന് കോട്ടയിലെത്തൂ!' },
    skyTop: '#3a86ff',
    skyBottom: '#ffbe0b',
    fogColor: '#a2d2ff',
    fogDensity: 0.007,
    ambientColor: '#fff9ec',
    sunColor: '#ffe599',
    accentColor: '#ffbe0b',
    physics: { gravity: 29, moveSpeed: 10.2, jumpForce: 14.0, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'marble', color: '#f8f9fa' },
      { x: 0, y: 0.7, z: -9.5, w: 3.4, h: 0.8, d: 7.5, type: 'marble', color: '#e9ecef' },
      { x: 0, y: 1.5, z: -18.5, w: 4.8, h: 1.0, d: 4.8, type: 'moving', moveAxis: 'y', moveRange: 1.8, moveSpeed: 1.8, color: '#ffd166' },
      { x: 0, y: 2.6, z: -27.5, w: 6.5, h: 1.2, d: 6.5, type: 'marble', color: '#f8f9fa', checkpoint: true },
      { x: -4.5, y: 3.4, z: -36.5, w: 3.4, h: 0.8, d: 7, type: 'marble', color: '#dee2e6' },
      { x: 2.5, y: 4.2, z: -45.5, w: 4.8, h: 1.0, d: 4.8, type: 'moving', moveAxis: 'x', moveRange: 3.8, moveSpeed: 2.4, color: '#a2d2ff' },
      { x: 0, y: 5.0, z: -55.5, w: 8.5, h: 1.5, d: 8.5, type: 'marble', color: '#fff3b0' }
    ],
    stars: [
      { x: 0, y: 3.4, z: -18.5 },
      { x: -4.5, y: 5.0, z: -36.5 },
      { x: 2.5, y: 6.0, z: -45.5 }
    ],
    coins: [
      ...coinLine(0, 2.0, -4, 0, 2.2, -12, 5),
      ...coinLine(0, 4.0, -25, -4, 4.6, -35, 5),
      ...coinLine(-2, 5.2, -40, 2.5, 5.8, -45, 4),
      ...coinLine(1, 6.2, -49, 0, 6.4, -53, 3)
    ],
    enemies: [
      { x: 0, y: 3.4, z: -27.5, type: 'knight', patrolRange: 2.4, speed: 2.8, color: '#4361ee' },
      { x: -4.5, y: 4.2, z: -36.5, type: 'knight', patrolRange: 1.5, speed: 2.9, color: '#f72585' }
    ],
    portalPos: { x: 0, y: 6.1, z: -56 }
  },

  // 12. Desert Adventure
  {
    id: 12,
    theme: 'desert',
    musicTheme: 'desert',
    mechanic: 'pyramidPuzzle',
    switchesRequired: 3,
    name: { en: 'Desert Adventure', ml: 'ഡെസേർട്ട് അഡ്വഞ്ചർ' },
    subtitle: { en: 'Escape sandstorms & solve pyramid puzzles', ml: 'മണൽക്കാറ്റിനെ അതിജീവിച്ച് പിരമിഡ് രഹസ്യം അഴിക്കൂ' },
    objective: { en: 'Activate 3 Pyramid Switches to open the Tomb Portal!', ml: 'പോർട്ടൽ തുറക്കാൻ 3 പിരമിഡ് സ്വിച്ചുകൾ അമർത്തൂ!' },
    skyTop: '#7f4f24',
    skyBottom: '#ffd166',
    fogColor: '#e9c46a',
    fogDensity: 0.01,
    ambientColor: '#ffe8b6',
    sunColor: '#ffbe0b',
    accentColor: '#f4a261',
    physics: { gravity: 29, moveSpeed: 10.0, jumpForce: 13.8, friction: 0.84, windX: -1.8 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7.5, h: 1.2, d: 7.5, type: 'sandstone', color: '#e9c46a' },
      { x: -5, y: 0.9, z: -9, w: 5.5, h: 1.1, d: 5.5, type: 'sandstone', color: '#f4a261' },
      { x: 5, y: 0.9, z: -9, w: 5.5, h: 1.1, d: 5.5, type: 'sandstone', color: '#f4a261' },
      { x: 0, y: 1.6, z: -18, w: 6.5, h: 1.2, d: 6.5, type: 'sandstone', color: '#e76f51', checkpoint: true },
      { x: 0, y: 2.6, z: -27, w: 5, h: 1.0, d: 5, type: 'moving', moveAxis: 'x', moveRange: 3.4, moveSpeed: 2.2, color: '#e9c46a' },
      { x: 0, y: 3.4, z: -36, w: 6, h: 1.2, d: 6, type: 'sandstone', color: '#f4a261' },
      { x: 0, y: 4.4, z: -46, w: 8.5, h: 1.5, d: 8.5, type: 'sandstone', color: '#d4a373' }
    ],
    switches: [
      { x: -5, y: 1.6, z: -9, color: '#00f5d4' },
      { x: 5, y: 1.6, z: -9, color: '#ff006e' },
      { x: 0, y: 4.1, z: -36, color: '#ffd166' }
    ],
    stars: [
      { x: -5, y: 2.8, z: -9 },
      { x: 5, y: 2.8, z: -9 },
      { x: 0, y: 4.5, z: -27 }
    ],
    coins: [
      ...coinLine(-1, 1.9, -3, -5, 2.3, -8.5, 3),
      ...coinLine(1, 1.9, -3, 5, 2.3, -8.5, 3),
      ...coinLine(0, 3.2, -18, 0, 4.2, -26, 4),
      ...coinLine(0, 4.8, -36, 0, 5.6, -44, 4)
    ],
    enemies: [
      { x: 0, y: 2.4, z: -18, type: 'mummy', patrolRange: 2.4, speed: 2.7, color: '#dda15e' },
      { x: 0, y: 4.2, z: -36, type: 'mummy', patrolRange: 2.3, speed: 3.0, color: '#bc6c25' }
    ],
    portalPos: { x: 0, y: 5.5, z: -46.5 }
  },

  // 13. Mushroom Kingdom
  {
    id: 13,
    theme: 'mushroom',
    musicTheme: 'mushroom',
    name: { en: 'Mushroom Kingdom', ml: 'മഷ്റൂം കിംഗ്ഡം' },
    subtitle: { en: 'Bounce on giant mushrooms & platforms', ml: 'ഭീമൻ കൂണുകളിൽ ഉയരത്തിൽ ചാടി മുന്നേറൂ' },
    objective: { en: 'Bounce skyward to the Spore Portal!', ml: 'കൂണുകളിൽ ചാടി പോർട്ടലിൽ എത്തൂ!' },
    skyTop: '#2b2d42',
    skyBottom: '#ff758f',
    fogColor: '#8338ec',
    fogDensity: 0.008,
    ambientColor: '#ffd6ff',
    sunColor: '#fff0f3',
    accentColor: '#ff4d6d',
    physics: { gravity: 29, moveSpeed: 10.2, jumpForce: 13.8, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'grass', color: '#52b788' },
      { x: 0, y: 0.6, z: -8, w: 4.5, h: 1.0, d: 4.5, type: 'bounce', bounceForce: 21, color: '#ff4d6d' },
      { x: 0, y: 4.2, z: -16.5, w: 5.5, h: 1.1, d: 5.5, type: 'mushroom', color: '#c77dff' },
      { x: -4, y: 4.6, z: -24.5, w: 4.5, h: 1.0, d: 4.5, type: 'bounce', bounceForce: 22, color: '#ff9e00' },
      { x: 0, y: 8.2, z: -33, w: 6, h: 1.2, d: 6, type: 'mushroom', color: '#7209b7', checkpoint: true },
      { x: 4, y: 8.5, z: -41.5, w: 4.6, h: 1.0, d: 4.6, type: 'moving', moveAxis: 'x', moveRange: 3.2, moveSpeed: 2.3, color: '#4cc9f0' },
      { x: 0, y: 9.0, z: -50, w: 4.5, h: 1.0, d: 4.5, type: 'bounce', bounceForce: 20, color: '#ff4d6d' },
      { x: 0, y: 12.2, z: -58.5, w: 8.5, h: 1.4, d: 8.5, type: 'mushroom', color: '#9d4edd' }
    ],
    stars: [
      { x: 0, y: 5.8, z: -12 },
      { x: -4, y: 9.5, z: -28 },
      { x: 4, y: 10.5, z: -41.5 }
    ],
    coins: [
      ...coinLine(0, 3.0, -8, 0, 5.8, -14, 4),
      ...coinLine(-4, 7.0, -24.5, 0, 9.8, -31, 4),
      ...coinLine(0, 10.0, -35, 4, 10.3, -41, 4),
      ...coinLine(0, 11.5, -50, 0, 13.8, -56, 4)
    ],
    enemies: [
      { x: 0, y: 5.0, z: -16.5, type: 'slime', patrolRange: 2.0, speed: 2.6, color: '#ff006e' },
      { x: 0, y: 9.0, z: -33, type: 'slime', patrolRange: 2.4, speed: 3.0, color: '#3a86ff' }
    ],
    portalPos: { x: 0, y: 13.2, z: -59 }
  },

  // 14. Crystal Cave
  {
    id: 14,
    theme: 'crystal',
    musicTheme: 'crystal',
    mechanic: 'crystalDoors',
    switchesRequired: 3,
    name: { en: 'Crystal Cave', ml: 'ക്രിസ്റ്റൽ കേവ്' },
    subtitle: { en: 'Solve crystal puzzles & unlock secret doors', ml: 'ക്രിസ്റ്റൽ പസിലുകൾ പരിഹരിച്ച് രഹസ്യ വാതിൽ തുറക്കൂ' },
    objective: { en: 'Touch all 3 Crystal Nodes to unlock the Secret Door!', ml: 'രഹസ്യ വാതിൽ തുറക്കാൻ 3 ക്രിസ്റ്റൽ സ്വിച്ചുകൾ തൊടൂ!' },
    skyTop: '#0b091e',
    skyBottom: '#2d1b69',
    fogColor: '#1a1040',
    fogDensity: 0.012,
    ambientColor: '#9bf6ff',
    sunColor: '#bdb2ff',
    accentColor: '#00f5d4',
    physics: { gravity: 29, moveSpeed: 10.2, jumpForce: 13.8, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'crystal', color: '#4361ee' },
      { x: 0, y: 0.8, z: -9, w: 6, h: 1.1, d: 6, type: 'crystal', color: '#4cc9f0' },
      { x: -5.5, y: 1.8, z: -17, w: 4.8, h: 1.1, d: 4.8, type: 'crystal', color: '#f72585' },
      { x: 5.5, y: 1.8, z: -17, w: 4.8, h: 1.1, d: 4.8, type: 'crystal', color: '#00f5d4' },
      { x: 0, y: 2.4, z: -26, w: 6.5, h: 1.2, d: 6.5, type: 'crystal', color: '#7209b7', checkpoint: true },
      { x: 0, y: 3.4, z: -35, w: 4.8, h: 1.0, d: 4.8, type: 'moving', moveAxis: 'x', moveRange: 3.8, moveSpeed: 2.3, color: '#9bf6ff' },
      { x: 0, y: 4.2, z: -44.5, w: 6, h: 1.2, d: 6, type: 'crystal', color: '#480ca8' },
      { x: 0, y: 4.8, z: -54, w: 8, h: 1.4, d: 8, type: 'crystal', color: '#3a0ca3' }
    ],
    switches: [
      { x: -5.5, y: 2.5, z: -17, color: '#f72585' },
      { x: 5.5, y: 2.5, z: -17, color: '#00f5d4' },
      { x: 0, y: 4.9, z: -44.5, color: '#ffd166' }
    ],
    stars: [
      { x: -5.5, y: 3.7, z: -17 },
      { x: 5.5, y: 3.7, z: -17 },
      { x: 0, y: 5.2, z: -35 }
    ],
    coins: [
      ...coinLine(0, 2.0, -3.5, 0, 2.4, -8, 3),
      ...coinLine(-2, 3.0, -12, -5.5, 3.4, -16, 3),
      ...coinLine(2, 3.0, -12, 5.5, 3.4, -16, 3),
      ...coinLine(0, 4.0, -25, 0, 5.6, -42, 5)
    ],
    enemies: [
      { x: 0, y: 1.6, z: -9, type: 'crystalGolem', patrolRange: 2.2, speed: 2.7, color: '#f72585' },
      { x: 0, y: 3.2, z: -26, type: 'crystalGolem', patrolRange: 2.5, speed: 3.0, color: '#00f5d4' }
    ],
    portalPos: { x: 0, y: 5.8, z: -54.5 }
  },

  // 15. Dragon Valley (Mini-Boss)
  {
    id: 15,
    theme: 'dragon',
    musicTheme: 'dragon',
    mechanic: 'dragonBoss',
    boss: { type: 'dragon', hp: 3, name: { en: 'Flame Dragon', ml: 'ഫ്ലെയിം ഡ്രാഗൺ' }, pos: { x: 0, y: 4.5, z: -44 } },
    name: { en: 'Dragon Valley', ml: 'ഡ്രാഗൺ വാലി' },
    subtitle: { en: 'Avoid dragons & defeat the Dragon Guardian', ml: 'ഡ്രാഗണുകളെ ഒഴിവാക്കി ഡ്രാഗൺ ബോസിനെ തോൽപ്പിക്കൂ' },
    objective: { en: 'Collect Energy Orbs or stomp the Dragon 3 times!', ml: 'ഡ്രാഗൺ ഗാർഡിയനെ 3 തവണ തോൽപ്പിക്കൂ!' },
    skyTop: '#240b05',
    skyBottom: '#d94e1f',
    fogColor: '#591a0d',
    fogDensity: 0.009,
    ambientColor: '#ffd6a5',
    sunColor: '#ff7b00',
    accentColor: '#ff4800',
    physics: { gravity: 30, moveSpeed: 10.4, jumpForce: 14.0, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'basalt', color: '#4a3531' },
      { x: 0, y: 0.8, z: -9, w: 5.2, h: 1.1, d: 5.2, type: 'basalt', color: '#5c3f39' },
      { x: -3.5, y: 1.6, z: -18, w: 4.8, h: 1.0, d: 4.8, type: 'moving', moveAxis: 'x', moveRange: 3.5, moveSpeed: 2.4, color: '#7a4538' },
      { x: 2.5, y: 2.2, z: -27, w: 5.5, h: 1.2, d: 5.5, type: 'basalt', color: '#4a3531', checkpoint: true },
      // Dragon Boss Arena!
      { x: 0, y: 2.6, z: -43, w: 17, h: 1.6, d: 17, type: 'arena', color: '#3b2421' }
    ],
    stars: [
      { x: -3.5, y: 3.4, z: -18 },
      { x: 2.5, y: 4.0, z: -27 },
      { x: 0, y: 5.0, z: -48 }
    ],
    coins: [
      ...coinLine(0, 2.0, -3.5, 0, 2.6, -8, 3),
      ...coinLine(-2, 3.2, -13, 2.5, 3.8, -26, 4),
      ...coinLine(-5, 4.0, -39, 5, 4.0, -39, 5),
      ...coinLine(-5, 4.0, -47, 5, 4.0, -47, 5)
    ],
    enemies: [
      { x: 0, y: 2.4, z: -13, type: 'fireDragon', patrolRange: 4.5, speed: 3.4, color: '#ff5400' },
      { x: 0, y: 3.8, z: -32, type: 'fireDragon', patrolRange: 5.0, speed: 3.6, color: '#e63946' }
    ],
    portalPos: { x: 0, y: 3.8, z: -49 }
  },

  // 16. Mirror World
  {
    id: 16,
    theme: 'mirror',
    musicTheme: 'mirror',
    mechanic: 'mirrorDisappear',
    switchesRequired: 2,
    name: { en: 'Mirror World', ml: 'മിറർ വേൾഡ്' },
    subtitle: { en: 'Reflection puzzles & disappearing platforms', ml: 'കണ്ണാടി പസിലുകളും അപ്രത്യക്ഷമാകുന്ന പ്ലാറ്റ്ഫോമുകളും' },
    objective: { en: 'Activate 2 Mirror Prisms & time disappearing platforms!', ml: '2 മിറർ സ്വിച്ചുകൾ അമർത്തി പോർട്ടലിൽ എത്തൂ!' },
    skyTop: '#14213d',
    skyBottom: '#a8dadc',
    fogColor: '#457b9d',
    fogDensity: 0.008,
    ambientColor: '#f1faee',
    sunColor: '#e0fbfc',
    accentColor: '#48cae4',
    physics: { gravity: 29, moveSpeed: 10.4, jumpForce: 14.0, friction: 0.86 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'mirror', color: '#a8dadc' },
      { x: 0, y: 0.7, z: -8.5, w: 5, h: 1.0, d: 5, type: 'disappear', phase: 0, period: 4.5, color: '#caf0f8' },
      { x: -4.5, y: 1.5, z: -16.5, w: 5, h: 1.1, d: 5, type: 'mirror', color: '#90e0ef' },
      { x: 4.5, y: 1.5, z: -16.5, w: 5, h: 1.1, d: 5, type: 'mirror', color: '#90e0ef' },
      { x: 0, y: 2.2, z: -25, w: 6, h: 1.2, d: 6, type: 'mirror', color: '#48cae4', checkpoint: true },
      { x: 0, y: 3.0, z: -33.5, w: 5, h: 1.0, d: 5, type: 'disappear', phase: 1.5, period: 4.5, color: '#caf0f8' },
      { x: 0, y: 3.8, z: -42, w: 5, h: 1.0, d: 5, type: 'disappear', phase: 0.5, period: 4.5, color: '#ade8f4' },
      { x: 0, y: 4.5, z: -51, w: 8.5, h: 1.4, d: 8.5, type: 'mirror', color: '#00b4d8' }
    ],
    switches: [
      { x: -4.5, y: 2.2, z: -16.5, color: '#48cae4' },
      { x: 4.5, y: 2.2, z: -16.5, color: '#ff66d9' }
    ],
    stars: [
      { x: -4.5, y: 3.4, z: -16.5 },
      { x: 4.5, y: 3.4, z: -16.5 },
      { x: 0, y: 5.6, z: -42 }
    ],
    coins: [
      ...coinLine(0, 1.9, -3.5, 0, 2.3, -8, 3),
      ...coinLine(-2, 3.0, -12, 2, 3.0, -12, 3),
      ...coinLine(0, 3.8, -24, 0, 5.4, -41, 5)
    ],
    enemies: [
      { x: 0, y: 3.0, z: -25, type: 'mirrorWraith', patrolRange: 2.4, speed: 3.0, color: '#00f5d4' }
    ],
    portalPos: { x: 0, y: 5.5, z: -51.5 }
  },

  // 17. Rainbow Falls
  {
    id: 17,
    theme: 'falls',
    musicTheme: 'falls',
    name: { en: 'Rainbow Falls', ml: 'റെയിൻബോ ഫാൾസ്' },
    subtitle: { en: 'Navigate waterfalls & flying obstacles', ml: 'മഴവില്ല് വെള്ളച്ചാട്ടവും പറക്കുന്ന തടസ്സങ്ങളും കടക്കൂ' },
    objective: { en: 'Ride the rainbow mist to the Waterfall Portal!', ml: 'വെള്ളച്ചാട്ടത്തിന് മുകളിലെ പോർട്ടലിൽ എത്തൂ!' },
    skyTop: '#1d3557',
    skyBottom: '#ff99c8',
    fogColor: '#a9def9',
    fogDensity: 0.007,
    ambientColor: '#ffffff',
    sunColor: '#fcf6bd',
    accentColor: '#ff70a6',
    physics: { gravity: 28, moveSpeed: 10.5, jumpForce: 14.0, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'rainbow', color: '#ff70a6' },
      { x: 0, y: 0.8, z: -8.5, w: 5, h: 1.0, d: 5, type: 'bounce', bounceForce: 20, color: '#70d6ff' },
      { x: 3.5, y: 4.0, z: -17, w: 5.2, h: 1.1, d: 5.2, type: 'rainbow', color: '#ff9770' },
      { x: -3.5, y: 4.8, z: -25.5, w: 5.2, h: 1.1, d: 5.2, type: 'rainbow', color: '#ffd670', checkpoint: true },
      { x: 0, y: 5.5, z: -34.5, w: 4.8, h: 1.0, d: 4.8, type: 'moving', moveAxis: 'x', moveRange: 4.2, moveSpeed: 2.5, color: '#e9ff70' },
      { x: 0, y: 6.2, z: -43.5, w: 5, h: 1.0, d: 5, type: 'bounce', bounceForce: 20, color: '#00f5d4' },
      { x: 0, y: 9.4, z: -53, w: 8.5, h: 1.4, d: 8.5, type: 'rainbow', color: '#9b5de5' }
    ],
    stars: [
      { x: 3.5, y: 5.8, z: -17 },
      { x: 0, y: 7.3, z: -34.5 },
      { x: 0, y: 11.2, z: -48 }
    ],
    coins: [
      ...coinLine(0, 3.0, -8.5, 3.5, 5.4, -16, 4),
      ...coinLine(1.5, 5.8, -20, -3.5, 6.4, -24.5, 4),
      ...coinLine(-2, 6.6, -28, 0, 7.8, -42, 5),
      ...coinLine(0, 9.6, -44, 0, 11.0, -51, 3)
    ],
    enemies: [
      { x: 0, y: 5.4, z: -21, type: 'skyBird', patrolRange: 4.5, speed: 3.6, color: '#ff006e' },
      { x: 0, y: 7.0, z: -39, type: 'skyBird', patrolRange: 4.8, speed: 3.9, color: '#3a86ff' }
    ],
    portalPos: { x: 0, y: 10.4, z: -53.5 }
  },

  // 18. Shadow World
  {
    id: 18,
    theme: 'shadow',
    musicTheme: 'shadow',
    name: { en: 'Shadow World', ml: 'ഷാഡോ വേൾഡ്' },
    subtitle: { en: 'Survive shadow monsters & dark challenges', ml: 'നിഴൽ രാക്ഷസന്മാരെയും ഇരുട്ടിനെയും അതിജീവിക്കൂ' },
    objective: { en: 'Break through the Darkness to the Shadow Gate!', ml: 'ഇരുട്ടിനെ കീഴടക്കി ഷാഡോ ഗേറ്റിൽ എത്തൂ!' },
    skyTop: '#05020a',
    skyBottom: '#1c0f33',
    fogColor: '#090414',
    fogDensity: 0.017,
    ambientColor: '#7b61ff',
    sunColor: '#c77dff',
    accentColor: '#9d4edd',
    physics: { gravity: 30, moveSpeed: 10.5, jumpForce: 14.0, friction: 0.85 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'shadow', color: '#1b102e' },
      { x: 0, y: 0.8, z: -8.5, w: 5, h: 1.1, d: 5, type: 'shadow', color: '#24143d' },
      { x: -4, y: 1.7, z: -17, w: 4.6, h: 1.0, d: 4.6, type: 'moving', moveAxis: 'x', moveRange: 3.8, moveSpeed: 2.6, color: '#3b1c63' },
      { x: 0, y: 2.5, z: -26, w: 6, h: 1.2, d: 6, type: 'shadow', color: '#1b102e', checkpoint: true },
      { x: 4, y: 3.4, z: -35, w: 4.8, h: 1.0, d: 4.8, type: 'disappear', phase: 0, period: 4.0, color: '#5a189a' },
      { x: -2.5, y: 4.2, z: -43.5, w: 5.2, h: 1.1, d: 5.2, type: 'shadow', color: '#24143d' },
      { x: 0, y: 5.0, z: -53, w: 8.5, h: 1.4, d: 8.5, type: 'shadow', color: '#3c096c' }
    ],
    stars: [
      { x: -4, y: 3.5, z: -17 },
      { x: 4, y: 5.2, z: -35 },
      { x: -2.5, y: 6.0, z: -43.5 }
    ],
    coins: [
      ...coinLine(0, 2.0, -3.5, 0, 2.5, -8, 3),
      ...coinLine(-2, 3.2, -12, 0, 4.0, -25, 4),
      ...coinLine(0, 4.2, -28, 4, 5.0, -34, 3),
      ...coinLine(1, 5.6, -39, 0, 6.4, -50, 4)
    ],
    enemies: [
      { x: 0, y: 1.7, z: -8.5, type: 'shadowMonster', patrolRange: 2.2, speed: 3.1, color: '#7209b7' },
      { x: 0, y: 3.4, z: -26, type: 'shadowMonster', patrolRange: 2.5, speed: 3.3, color: '#f72585' },
      { x: -2.5, y: 5.1, z: -43.5, type: 'shadowMonster', patrolRange: 2.2, speed: 3.5, color: '#9d4edd' }
    ],
    portalPos: { x: 0, y: 6.0, z: -53.5 }
  },

  // 19. Cosmic Boss Battle
  {
    id: 19,
    theme: 'cosmicboss',
    musicTheme: 'boss',
    mechanic: 'cosmicBoss',
    boss: { type: 'cosmic', hp: 5, name: { en: 'Void Titan', ml: 'വോയിഡ് ടൈറ്റൻ' }, pos: { x: 0, y: 2.2, z: -26 } },
    name: { en: 'Cosmic Boss Battle', ml: 'കോസ്മിക് ബോസ് ബാറ്റിൽ' },
    subtitle: { en: 'Fight the Giant Void Titan!', ml: 'ഭീമൻ കോസ്മിക് ബോസിനോട് പോരാടൂ!' },
    objective: { en: 'Strike the Void Titan 5 times using Energy Orbs or Stomp!', ml: 'വോയിഡ് ടൈറ്റനെ 5 തവണ ആക്രമിച്ചു തോൽപ്പിക്കൂ!' },
    skyTop: '#090014',
    skyBottom: '#6a00f4',
    fogColor: '#240046',
    fogDensity: 0.008,
    ambientColor: '#e0aaff',
    sunColor: '#ff70d9',
    accentColor: '#ff007f',
    physics: { gravity: 28, moveSpeed: 10.8, jumpForce: 14.5, friction: 0.86 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7, h: 1.2, d: 7, type: 'neon', color: '#240046' },
      { x: 0, y: 0.6, z: -9, w: 5, h: 1.0, d: 5, type: 'bounce', bounceForce: 19, color: '#ff007f' },
      // Giant Cosmic Arena
      { x: 0, y: 1.4, z: -26, w: 22, h: 1.8, d: 22, type: 'arena', color: '#1b0638' }
    ],
    stars: [
      { x: -8, y: 3.6, z: -26 },
      { x: 8, y: 3.6, z: -26 },
      { x: 0, y: 4.5, z: -34 }
    ],
    coins: [
      ...coinLine(0, 2.0, -3.5, 0, 3.0, -14, 4),
      ...coinLine(-7, 3.0, -19, 7, 3.0, -19, 5),
      ...coinLine(-7, 3.0, -33, 7, 3.0, -33, 5)
    ],
    enemies: [],
    portalPos: { x: 0, y: 2.8, z: -35 }
  },

  // 20. Ultimate Rainbow Galaxy (Final Boss + Rainbow Crystal Ending!)
  {
    id: 20,
    theme: 'ultimategalaxy',
    musicTheme: 'finale',
    mechanic: 'finalBoss',
    boss: { type: 'overlord', hp: 6, name: { en: 'Galaxy Overlord', ml: 'ഗാലക്സി ഓവർലോർഡ്' }, pos: { x: 0, y: 3.6, z: -48 } },
    name: { en: 'Ultimate Rainbow Galaxy', ml: 'അൾട്ടിമേറ്റ് റെയിൻബോ ഗാലക്സി' },
    subtitle: { en: 'Final challenge! Recover the Rainbow Crystal!', ml: 'അവസാന പോരാട്ടം! റെയിൻബോ ക്രിസ്റ്റൽ വീണ്ടെടുക്കൂ!' },
    objective: { en: 'Defeat the Galaxy Overlord & recover the Rainbow Crystal!', ml: 'അവസാന ബോസിനെ തോൽപ്പിച്ച് റെയിൻബോ ക്രിസ്റ്റൽ വീണ്ടെടുക്കൂ!' },
    skyTop: '#12002b',
    skyBottom: '#ff4ecd',
    fogColor: '#3c096c',
    fogDensity: 0.006,
    ambientColor: '#ffffff',
    sunColor: '#ffe5ec',
    accentColor: '#ffbe0b',
    physics: { gravity: 28, moveSpeed: 11.0, jumpForce: 14.6, friction: 0.86 },
    platforms: [
      { x: 0, y: 0, z: 0, w: 7.5, h: 1.2, d: 7.5, type: 'rainbow', color: '#ff4b6e' },
      { x: 0, y: 0.8, z: -9, w: 5.2, h: 1.1, d: 5.2, type: 'rainbow', color: '#ff9f1c' },
      { x: -3.5, y: 1.6, z: -18, w: 4.8, h: 1.0, d: 4.8, type: 'moving', moveAxis: 'x', moveRange: 3.8, moveSpeed: 2.6, color: '#2ec4b6' },
      { x: 0, y: 2.3, z: -27, w: 6.5, h: 1.2, d: 6.5, type: 'rainbow', color: '#3a86ff', checkpoint: true },
      // Ultimate Final Boss Arena!
      { x: 0, y: 2.8, z: -48, w: 24, h: 1.8, d: 24, type: 'arena', color: '#2b0a4d' }
    ],
    stars: [
      { x: -3.5, y: 3.4, z: -18 },
      { x: -8.5, y: 5.0, z: -48 },
      { x: 8.5, y: 5.0, z: -48 }
    ],
    coins: [
      ...coinLine(0, 2.0, -3.5, 0, 2.6, -8, 3),
      ...coinLine(-2, 3.2, -13, 0, 3.8, -26, 4),
      ...coinLine(-8, 4.4, -40, 8, 4.4, -40, 5),
      ...coinLine(-8, 4.4, -56, 8, 4.4, -56, 5)
    ],
    enemies: [
      { x: 0, y: 3.1, z: -27, type: 'shadowMonster', patrolRange: 2.4, speed: 3.2, color: '#ff007f' }
    ],
    portalPos: { x: 0, y: 4.4, z: -55 }
  }
];

import { MythCharacter, RealmInfo } from '../types';

export const REALMS: RealmInfo[] = [
  {
    id: 'suryavansha',
    name: 'Suryavansha',
    sanskritTitle: 'सूर्यवंश · Solar Dominion',
    subtitle: 'Citadels of Cast Brass & Unsetting Dawn',
    element: 'Solar Fire & Gilded Bronze',
    paletteAccent: '#B59449',
    description:
      'High above the burning horizon of Meru, solar dynasties forge astrolabes, war-chariots, and eternal sun-seals that govern cosmic time.',
    landmark: 'The Twelve-Spoked Chariot Observatory',
  },
  {
    id: 'patala',
    name: 'Patala Abyss',
    sanskritTitle: 'पाताल · Subterranean Vault',
    subtitle: 'Basalt Sanctums & Serpent-Lit Caverns',
    element: 'Obsidian, Venom-Jade & Deep Flame',
    paletteAccent: '#6B1D2F',
    description:
      'Beneath seven strata of volcanic stone lie the jewel-vaults of the Naga sovereigns—keepers of forgotten treaties, primordial oceans, and hidden crowns.',
    landmark: 'The Bhogavati Jewel-Throne',
  },
  {
    id: 'devaloka',
    name: 'Devaloka Spire',
    sanskritTitle: 'देवलोक · Astral Firmament',
    subtitle: 'Cloud-Bound Courts of Lightning & Soma',
    element: 'Storm Silver & Celestial Ivory',
    paletteAccent: '#8E6F2E',
    description:
      'A suspended archipelago of alabaster temples where thunder-forged vajras and lunar chalices maintain the equilibrium between tempest and song.',
    landmark: 'Amaravati Nimbus Colonnade',
  },
  {
    id: 'vanavasa',
    name: 'Vanavasa Grove',
    sanskritTitle: 'वनवास · Verdant Sanctuary',
    subtitle: 'Living Banyan Cathedrals & Yaksha Lanterns',
    element: 'Petrified Amber, Teak & Moss Patina',
    paletteAccent: '#4A5D3F',
    description:
      'Ancient forests whose roots remember the first rains. Here, forest guardians shelter lost travelers and seal earthen oaths inside carved amber.',
    landmark: 'The Thousand-Rooted Kalpavriksha',
  },
  {
    id: 'kailasa',
    name: 'Kailasa Monolith',
    sanskritTitle: 'कैलास · Glacial Ascent',
    subtitle: 'Silent Peaks of Ash, Frost & Cosmic Rhythm',
    element: 'Ash Granite, Cold Iron & Star-Quartz',
    paletteAccent: '#4F5861',
    description:
      'Where time slows to a single drumbeat. Monolithic shrines carved directly from Himalayan obsidian preserve the stillness between creation and dissolution.',
    landmark: 'The Damaru Resonance Amphitheater',
  },
];

export const CHARACTERS: MythCharacter[] = [
  {
    id: 'char-surya-rathi',
    name: 'Arka-Vivasvan',
    epithet: 'Charioteer of the Twelfth Dawn',
    realm: 'suryavansha',
    archetype: 'Solar Sovereign',
    alignment: 'Solar',
    motif: 'surya-chariot',
    sacredRelic: 'The Twelve-Spoked Wheel of Rta',
    quote: 'Time does not pass; it revolves around a single unblinking axle.',
    summary:
      'Guardian of cosmic cadence who steers the bronze-winged sun-barge across the meridians of Loka, casting shadows that measure empires.',
    loreChronicle:
      'Forged during the First Solstice when twelve lesser flames were braided into one wheel, Arka-Vivasvan speaks only in astronomical intervals. Whenever a dynasty fractures its oath, one spoke of his chariot dims until a mortal artisan restores its symmetry in lost-wax bronze.',
    stats: { dominion: 96, arcana: 88, resonance: 92 },
    linkedProductIds: ['prod-surya-sculpture', 'prod-surya-ring'],
  },
  {
    id: 'char-agni-kaul',
    name: 'Jatavedas-Agni',
    epithet: 'Keeper of the Threefold Hearth',
    realm: 'suryavansha',
    archetype: 'Alchemical Witness',
    alignment: 'Solar',
    motif: 'agni-chakra',
    sacredRelic: 'The Twin-Tongued Sacrificial Astrolabe',
    quote: 'Every alloy remembers the furnace that taught it to endure.',
    summary:
      'The dual-faced mediator between earth and firmament, carrying sacred embers through bronze conduits from mortal altars to the astral spire.',
    loreChronicle:
      'Before written treaties existed, oaths were whispered into embers. Jatavedas-Agni carries those vows inside a rotating brass chakra, illuminating truth in candlelight and turning perjury into harmless ash.',
    stats: { dominion: 89, arcana: 95, resonance: 90 },
    linkedProductIds: ['prod-agni-astrolabe'],
  },
  {
    id: 'char-vasuki-naga',
    name: 'Vasuki-Ananta',
    epithet: 'Sovereign of the Basalt Coils',
    realm: 'patala',
    archetype: 'Abyssal Warden',
    alignment: 'Abyssal',
    motif: 'naga-crown',
    sacredRelic: 'The Nagamani Diadem',
    quote: 'What sinks beneath the world is not lost—it is merely being cured in silence.',
    summary:
      'Lord of the seven subterranean treasuries, crowned with luminous crest-gems that illuminate the abyssal oceans below Patala.',
    loreChronicle:
      'When the cosmic ocean was churned, Vasuki lent his own spine as the binding cord. In gratitude, the deeper currents bestowed upon his court the Nagamani—stones that glow brightest in absolute darkness.',
    stats: { dominion: 94, arcana: 91, resonance: 87 },
    linkedProductIds: ['prod-naga-bust', 'prod-naga-signet'],
  },
  {
    id: 'char-bhairavi-kali',
    name: 'Raktabija-Kali',
    epithet: 'Mistress of the Crimson Threshold',
    realm: 'patala',
    archetype: 'Dissolution Sentinel',
    alignment: 'Abyssal',
    motif: 'kali-trishula',
    sacredRelic: 'The Obsidian Trishula of Crossing',
    quote: 'Fear is only the outer gate of clarity.',
    summary:
      'Fierce protector of the threshold between illusion and truth, wielding a three-pronged obsidian trident etched with burgundy lacquer.',
    loreChronicle:
      'Carved in volcanic glass and bound in temple silk, Raktabija-Kali guards the western stair of Patala. Collectors who keep her effigy in their study speak of an uncanny calm before difficult decisions.',
    stats: { dominion: 98, arcana: 93, resonance: 96 },
    linkedProductIds: ['prod-kali-monolith', 'prod-codex-crimson'],
  },
  {
    id: 'char-indra-vajri',
    name: 'Shakra-Vajri',
    epithet: 'Architect of the Storm Colonnade',
    realm: 'devaloka',
    archetype: 'Tempest Arbiter',
    alignment: 'Astral',
    motif: 'indra-vajra',
    sacredRelic: 'The Bone-Forged Vajra Scepter',
    quote: 'Lightning strikes only where the sky has grown too heavy to hold its silence.',
    summary:
      'Commander of the cloud-fortresses of Amaravati, channeling monsoon thunder through diamond-faceted bronze into living rain.',
    loreChronicle:
      'Legend tells that the original Vajra was shaped from the spine of a willing sage. Each miniature casting in the Loka Atelier preserves its five-pronged harmonic silhouette.',
    stats: { dominion: 93, arcana: 86, resonance: 89 },
    linkedProductIds: ['prod-vajra-relic'],
  },
  {
    id: 'char-soma-chandra',
    name: 'Soma-Nisha',
    epithet: 'Curator of the Nocturnal Tides',
    realm: 'devaloka',
    archetype: 'Lunar Mystic',
    alignment: 'Astral',
    motif: 'soma-chalice',
    sacredRelic: 'The Crescent Elixir Chalice',
    quote: 'Reflection is the gentler twin of illumination.',
    summary:
      'Mistress of starlit nectar and nocturnal botanicals, pouring silvered dew across the high gardens of Devaloka.',
    loreChronicle:
      'Every waxing phase, the silvered vessels of Soma-Nisha fill with dew that restores memory to weathered parchment. Her chalice motif adorns the guild’s rarest archival folios.',
    stats: { dominion: 82, arcana: 97, resonance: 94 },
    linkedProductIds: ['prod-soma-chalice', 'prod-codex-astral'],
  },
  {
    id: 'char-kubera-yaksha',
    name: 'Vaisravana-Yaksha',
    epithet: 'Warden of the Amber Lanterns',
    realm: 'vanavasa',
    archetype: 'Grove Custodian',
    alignment: 'Sylvan',
    motif: 'yaksha-lantern',
    sacredRelic: 'The Nine-Seed Nidhis Lantern',
    quote: 'True wealth grows like banyan aerials—quietly downward before reaching the sky.',
    summary:
      'Guardian of buried roots, amber vaults, and forest shrines, guiding lost pilgrims with warm mineral lanterns.',
    loreChronicle:
      'The Yaksha guilds of Vanavasa do not mint coin; they seal living seeds in fossilized resin and cast bronze cages around them so prosperity remains rooted in stewardship.',
    stats: { dominion: 87, arcana: 84, resonance: 95 },
    linkedProductIds: ['prod-yaksha-lantern', 'prod-blind-reliquary'],
  },
  {
    id: 'char-rudra-kailasa',
    name: 'Nataraja-Rudra',
    epithet: 'Dancer of the Silent Peak',
    realm: 'kailasa',
    archetype: 'Cosmic Ascetic',
    alignment: 'Glacial',
    motif: 'shiva-monolith',
    sacredRelic: 'The Ash-Ringed Damaru',
    quote: 'In the pause between two drumbeats, an entire universe turns over.',
    summary:
      'Seated upon the obsidian ridge of Kailasa, maintaining the rhythmic pulse that binds matter, silence, and ash.',
    loreChronicle:
      'No fire warms the upper amphitheater of Kailasa, yet the bronze rings cast in his honor remain faintly warm to the touch—an anomaly celebrated across the Loka Collectors Guild.',
    stats: { dominion: 99, arcana: 99, resonance: 98 },
    linkedProductIds: ['prod-kailasa-monolith', 'prod-blind-reliquary'],
  },
];

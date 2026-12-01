import { CommunityPoll, CommunityPost } from '../types';

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    authorName: 'Aarav Deshmukh',
    authorHandle: '@aarav_curates',
    authorRank: 'Sovereign Patron',
    realm: 'patala',
    tag: 'Showcase',
    title: 'Raktabija-Kali #019/108 under 2700K gallery spotlighting',
    excerpt:
      'Mounted the Crimson Threshold monolith on a matte black limestone pedestal. The urushi burgundy lacquer shifts from oxblood to ember gold depending on the angle of light.',
    motif: 'kali-trishula',
    createdAt: '2026-11-24T18:30:00Z',
    likes: 142,
    commentsCount: 19,
    featuredArtifact: 'Raktabija-Kali: Crimson Threshold',
  },
  {
    id: 'post-2',
    authorName: 'Meera Krishnan',
    authorHandle: '@meera_archivist',
    authorRank: 'Lore Keeper',
    realm: 'suryavansha',
    tag: 'Lore Theory',
    title: 'Why the Astrolabe’s third ring skips the 13th degree',
    excerpt:
      'Cross-referencing Plate IV in The Five Lokas Codex with Jatavedas-Agni’s chronicle: the missing degree marks the hidden eclipse window between Suryavansha and Patala.',
    motif: 'agni-chakra',
    createdAt: '2026-11-21T11:15:00Z',
    likes: 98,
    commentsCount: 27,
    featuredArtifact: 'Jatavedas Brass Astrolabe Relic',
  },
  {
    id: 'post-3',
    authorName: 'Julian Vance',
    authorHandle: '@vance_atelier',
    authorRank: 'Relic Warden',
    realm: 'vanavasa',
    tag: 'Unboxing',
    title: 'Pulled the Mythic Obsidian Trishula Chase on my third Amber Casket!',
    excerpt:
      'Never expected the 3% Mythic pull—the solid basalt base has serious heft for a 1/12 miniature, and the serial card registered straight into my Vault.',
    motif: 'yaksha-lantern',
    createdAt: '2026-11-18T09:40:00Z',
    likes: 215,
    commentsCount: 34,
    featuredArtifact: 'Sealed Reliquary — Cycle I',
  },
  {
    id: 'post-4',
    authorName: 'Devika Sen',
    authorHandle: '@sen_studiolab',
    authorRank: 'Master Sculptor',
    realm: 'kailasa',
    tag: 'Restoration',
    title: 'Wax conservation notes for cold-cast bronze & teak plinths',
    excerpt:
      'A quick archival care guide for fellow patrons living in coastal humidity: microcrystalline renaissance wax keeps raw brass gimbal pivots silky without darkening the gold leaf.',
    motif: 'shiva-monolith',
    createdAt: '2026-11-14T16:05:00Z',
    likes: 87,
    commentsCount: 14,
    featuredArtifact: 'Nataraja-Rudra: Ash & Resonance',
  },
];

export const INITIAL_POLL: CommunityPoll = {
  id: 'poll-cycle-3',
  question: 'Which Realm Relic should headline Cycle III Sovereign Sculptures?',
  closesIn: '6 days remaining',
  options: [
    {
      id: 'opt-garuda',
      label: 'Garuda-Suparna: Brass Winged Celestial Bust (Devaloka)',
      realm: 'devaloka',
      votes: 318,
    },
    {
      id: 'opt-varuna',
      label: 'Varuna’s Abyssal Tide Astrolabe (Patala)',
      realm: 'patala',
      votes: 284,
    },
    {
      id: 'opt-kalpavriksha',
      label: 'The Thousand-Rooted Kalpavriksha Diorama (Vanavasa)',
      realm: 'vanavasa',
      votes: 249,
    },
  ],
};

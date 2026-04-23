export type User = {
  id: string;
  handle: string;
  name: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  logCount: number;
};

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    handle: 'kushcritic',
    name: 'Mara Okafor',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    bio: 'Terpene tourist. Sativas before sunset.',
    followers: 12400,
    following: 287,
    logCount: 412,
  },
  {
    id: 'u2',
    handle: 'dankdiaries',
    name: 'Julian Reyes',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    bio: 'Sommelier of smoke. PNW-based.',
    followers: 8930,
    following: 502,
    logCount: 328,
  },
  {
    id: 'u3',
    handle: 'terphead',
    name: 'Priya Nair',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
    bio: 'Chasing myrcene. Indica evangelist.',
    followers: 5241,
    following: 184,
    logCount: 219,
  },
  {
    id: 'u4',
    handle: 'haze.tapes',
    name: 'Diego Park',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    bio: 'Archivist of loud flower.',
    followers: 3102,
    following: 99,
    logCount: 156,
  },
  {
    id: 'u5',
    handle: 'lowdosehi',
    name: 'Simone Belle',
    avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=200',
    bio: 'Microdoses & macro thoughts.',
    followers: 2134,
    following: 221,
    logCount: 98,
  },
  {
    id: 'u6',
    handle: 'flower.notes',
    name: 'Kai Ishikawa',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
    bio: "It's not about the THC.",
    followers: 1847,
    following: 312,
    logCount: 203,
  },
  {
    id: 'u7',
    handle: 'rosinqueeen',
    name: 'Aaliyah Monroe',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200',
    bio: 'Press everything. Solventless or nothing.',
    followers: 6720,
    following: 430,
    logCount: 541,
  },
  {
    id: 'u8',
    handle: 'cannabisculture',
    name: 'Trevor Walsh',
    avatar: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200',
    bio: 'Colorado born. I review what I grow.',
    followers: 4310,
    following: 178,
    logCount: 374,
  },
  {
    id: 'u9',
    handle: 'terpenequeen',
    name: 'Sofia Delgado',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200',
    bio: 'Nose first, then the high. Limonene loyalist.',
    followers: 9820,
    following: 601,
    logCount: 688,
  },
  {
    id: 'u10',
    handle: 'humboldtroots',
    name: 'Elijah Stone',
    avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=200',
    bio: 'Sun-grown only. Heritage genetics.',
    followers: 3240,
    following: 88,
    logCount: 292,
  },
  {
    id: 'u11',
    handle: 'blazeandbrunch',
    name: 'Nina Cortez',
    avatar: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=200',
    bio: 'Pairing flower with food since 2019.',
    followers: 7450,
    following: 392,
    logCount: 317,
  },
  {
    id: 'u12',
    handle: 'greenthumbjournals',
    name: 'Marcus Lee',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    bio: 'Home grower. Documenting every harvest.',
    followers: 2190,
    following: 265,
    logCount: 449,
  },
];

export const CURRENT_USER: User = {
  id: 'me',
  handle: 'you',
  name: 'You',
  avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200',
  bio: 'Just getting started.',
  followers: 0,
  following: 4,
  logCount: 0,
};

export const getUserById = (id: string) => {
  if (id === 'me') return CURRENT_USER;
  return MOCK_USERS.find((u) => u.id === id);
};

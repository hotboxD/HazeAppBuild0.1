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

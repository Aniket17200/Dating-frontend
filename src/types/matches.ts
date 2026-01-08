export type MatchStatus = 'new' | 'online' | 'superlike' | 'active' | 'reconnect';

export interface MatchProfile {
    id: string;
    name: string;
    age: number;
    job: string;
    image: string;
    status: MatchStatus;
    timeStatus: string;
    distance?: string;
    isVerified: boolean;
    hasUnread: boolean;
    tags?: string[];
}

export const MOCK_MATCHES: MatchProfile[] = [
    {
        id: '1',
        name: 'Sasha',
        age: 24,
        job: 'Fashion Designer @ Vogue',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeem_nqp1ul6i22JZc1Ckqgcq180p2PpkbAnmRBgyOPSPoVvV9WHuHDmQlQ4-WJM4aZOboAFrVRp7wfKsWbNkAS0_GaZRQiT8baF0P-UBd7Uka8kg4pG7eqgswE1roIbGG9Zjf8eEnwMsVfxyemzh_lAko3CqLArdJfikIdWdy345VyD4z9XBYGTA9QKlAZnfvXHSSY5UvzKdY8M91buVqU44qX2rsF5VakK6ZHq3HsKqRyZCdSgBWjZvV2drhsRG8puVZ3YtL4dY',
        status: 'new',
        timeStatus: 'Just now',
        isVerified: true,
        hasUnread: false,
        tags: ['🎨 Art', '✈️ Travel']
    },
    {
        id: '2',
        name: 'Elena',
        age: 22,
        job: '"Coffee addict ☕️"',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0maLNY1UzH7B7m4b1CSx6Y7z7P9_6Kh_cM3LNiXXF8lHp25dEEFXoqSzQb-F4tcZUJyrGOkfjpGOqbehM4QG74Q0WzwLTJwZ6SDMuTXs-YFmBe2qI2pZd3xX__n5OYzhsocrYUfTQT1xRVzQzcaA0v-eLSqZkmB6xdm-6I8Zc5lQY-ntwTt5YblvhOtoFaelTj_R2P4PoHvb6C6Q9m3QYk5nCynUOwiKHXBX8Zn6OooX8DF1JpAkp8aTajaevyIr2LtQI_L8VLVE',
        status: 'online',
        timeStatus: 'Online',
        isVerified: false,
        hasUnread: true,
    },
    {
        id: '3',
        name: 'Jessica',
        age: 25,
        job: 'UX Researcher',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeem_nqp1ul6i22JZc1Ckqgcq180p2PpkbAnmRBgyOPSPoVvV9WHuHDmQlQ4-WJM4aZOboAFrVRp7wfKsWbNkAS0_GaZRQiT8baF0P-UBd7Uka8kg4pG7eqgswE1roIbGG9Zjf8eEnwMsVfxyemzh_lAko3CqLArdJfikIdWdy345VyD4z9XBYGTA9QKlAZnfvXHSSY5UvzKdY8M91buVqU44qX2rsF5VakK6ZHq3HsKqRyZCdSgBWjZvV2drhsRG8puVZ3YtL4dY',
        status: 'active',
        timeStatus: '5 miles away',
        isVerified: true,
        hasUnread: false,
    },
    {
        id: '4',
        name: 'Liam',
        age: 26,
        job: '"Musician 🎸"',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0maLNY1UzH7B7m4b1CSx6Y7z7P9_6Kh_cM3LNiXXF8lHp25dEEFXoqSzQb-F4tcZUJyrGOkfjpGOqbehM4QG74Q0WzwLTJwZ6SDMuTXs-YFmBe2qI2pZd3xX__n5OYzhsocrYUfTQT1xRVzQzcaA0v-eLSqZkmB6xdm-6I8Zc5lQY-ntwTt5YblvhOtoFaelTj_R2P4PoHvb6C6Q9m3QYk5nCynUOwiKHXBX8Zn6OooX8DF1JpAkp8aTajaevyIr2LtQI_L8VLVE',
        status: 'superlike',
        timeStatus: 'Yesterday',
        isVerified: false,
        hasUnread: false,
    },
    {
        id: '5',
        name: 'John',
        age: 28,
        job: 'Chef',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0maLNY1UzH7B7m4b1CSx6Y7z7P9_6Kh_cM3LNiXXF8lHp25dEEFXoqSzQb-F4tcZUJyrGOkfjpGOqbehM4QG74Q0WzwLTJwZ6SDMuTXs-YFmBe2qI2pZd3xX__n5OYzhsocrYUfTQT1xRVzQzcaA0v-eLSqZkmB6xdm-6I8Zc5lQY-ntwTt5YblvhOtoFaelTj_R2P4PoHvb6C6Q9m3QYk5nCynUOwiKHXBX8Zn6OooX8DF1JpAkp8aTajaevyIr2LtQI_L8VLVE',
        status: 'reconnect',
        timeStatus: '5h ago',
        isVerified: false,
        hasUnread: false,
    }
];

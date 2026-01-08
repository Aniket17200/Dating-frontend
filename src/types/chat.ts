export interface User {
    id: number;
    name: string;
    avatar: string;
    isOnline: boolean;
    isVerified: boolean;
}

export interface Message {
    id: string;
    text: string;
    senderId: number; // 0 for current user
    timestamp: string;
    isRead: boolean;
    type: 'text' | 'typing';
}

export interface ChatThread {
    id: number;
    user: User;
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
    messages: Message[];
}

export const CURRENT_USER_ID = 0;

export const MOCK_CHATS: ChatThread[] = [
    {
        id: 1,
        user: { id: 1, name: "Sasha", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeem_nqp1ul6i22JZc1Ckqgcq180p2PpkbAnmRBgyOPSPoVvV9WHuHDmQlQ4-WJM4aZOboAFrVRp7wfKsWbNkAS0_GaZRQiT8baF0P-UBd7Uka8kg4pG7eqgswE1roIbGG9Zjf8eEnwMsVfxyemzh_lAko3CqLArdJfikIdWdy345VyD4z9XBYGTA9QKlAZnfvXHSSY5UvzKdY8M91buVqU44qX2rsF5VakK6ZHq3HsKqRyZCdSgBWjZvV2drhsRG8puVZ3YtL4dY", isOnline: true, isVerified: true },
        lastMessage: "Are you free Saturday? We could grab coffee before. ☕",
        lastMessageTime: "10:32 AM",
        unreadCount: 0,
        messages: [
            { id: '1', text: "Hey! I saw on your profile that you're into fashion design? That's super cool! 👗", senderId: 1, timestamp: "10:23 AM", isRead: true, type: 'text' },
            { id: '2', text: "Yeah, thanks! I've been doing it for about 3 years now. Just working on a new collection actually. What about you?", senderId: 0, timestamp: "10:25 AM", isRead: true, type: 'text' },
            { id: '3', text: "Oh nice! I'm in digital marketing, but I love art. Maybe you could show me some of your sketches sometime?", senderId: 1, timestamp: "10:28 AM", isRead: true, type: 'text' },
            { id: '4', text: "I'd love to! Actually, there's a gallery opening this weekend.", senderId: 0, timestamp: "10:30 AM", isRead: true, type: 'text' },
            { id: '5', text: "Are you free Saturday? We could grab coffee before. ☕", senderId: 0, timestamp: "10:32 AM", isRead: false, type: 'text' },
        ]
    },
    {
        id: 2,
        user: { id: 2, name: "Chloe", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIQHmkKwVmemBGfkfXViMcIw4rhDTtvpUfC-3NwHiRr3N12iW9zY1ZkLXXhTsIPIns7CBHVCy0LeDmk1UPNntb20jRfjIyXl5NgAQDUj5RXCa-ew4XKUEyNiqSiUhDqrTMXvlT2-0qEe7V31GyA7A2M_hggCnuC9KSsCAOcNu6Ant1_eGw54H_hx9pRR-KXmz_1kG_TOeUdspGkyWL1FH3TqWCzBgkZiUMT5Su3FRYPuAculHMXrN3ltF4dvApbvNwWrT94gmN31A", isOnline: true, isVerified: false },
        lastMessage: "Haha exactly! I was thinking the same thing.",
        lastMessageTime: "2h ago",
        unreadCount: 1,
        messages: []
    },
    {
        id: 3,
        user: { id: 3, name: "Marcus", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAOEokCdxPEwQtfRJ_ouq9_IcjmpCdMcc3RFphFdUdeqJMYJDPZzteQJYp7DDliB1rTZ92v__eaov5NEWriTKnMq_xuUsF1JzTY6UkLMhiNmlIJIwdzdLz3oCP-6NLdaHBWliu8w-aNCVTZYyrpE1OXlhFEl8zJp8JPK2XQ2q_Ikqb3oJbnu3RUiMUkZlLyLSwhZMBYR4zSx4Iqj9NhDl80lNSpeMbQcrkhGb8jWLmx9o16YXTZgc7W_5lVCTWcLqb00mXlfNMIng", isOnline: false, isVerified: false },
        lastMessage: "Did you see the new exhibit?",
        lastMessageTime: "Yesterday",
        unreadCount: 0,
        messages: []
    }
];

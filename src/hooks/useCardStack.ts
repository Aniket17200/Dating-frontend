import { useState, useCallback } from 'react';

export interface UserProfile {
    id: number;
    name: string;
    age: number;
    job: string;
    distance: string;
    bio: string;
    imageUrl: string;
    isVerified: boolean;
    isOnline: boolean;
    interests: string[];
}

const MOCK_PROFILES: UserProfile[] = [
    {
        id: 1,
        name: "Sasha",
        age: 24,
        job: "Fashion Designer",
        distance: "2 miles away",
        bio: "Ask me about my recent trip to Japan! Looking for someone who loves spontaneous adventures and good ramen.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeem_nqp1ul6i22JZc1Ckqgcq180p2PpkbAnmRBgyOPSPoVvV9WHuHDmQlQ4-WJM4aZOboAFrVRp7wfKsWbNkAS0_GaZRQiT8baF0P-UBd7Uka8kg4pG7eqgswE1roIbGG9Zjf8eEnwMsVfxyemzh_lAko3CqLArdJfikIdWdy345VyD4z9XBYGTA9QKlAZnfvXHSSY5UvzKdY8M91buVqU44qX2rsF5VakK6ZHq3HsKqRyZCdSgBWjZvV2drhsRG8puVZ3YtL4dY",
        isVerified: true,
        isOnline: true,
        interests: ["🎨 Art", "🍣 Sushi Lover", "✈️ Travel"]
    },
    {
        id: 2,
        name: "Jordan",
        age: 26,
        job: "Product Manager",
        distance: "5 miles away",
        bio: "Tech nerd by day, hiker by night.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZB_5qZgtz_r2O7PuWRkpSMEnedGQZNTsKg7fbXelupI5fMzxEktsfrH7CsX23l5AjaVdsRjcDBnouuVcIm4MvNuUsSwvtW9DYIwup4BG_SQt28YFBi7M3XuSpHIvgg-_FFnX0GLQmmxk4OneQ0ENxtZBQizLcGBCS2QQtpcH-IbyZI0sEQLoRR1GIP8qTMaUAii-suqMC8ukJaCF1dHTzsdz-EVIxeHLjNBh6vVcrvCwB7zRsFjaRIDx8DGbOq8g8sOLep4tnHAc1", // Fallback if not loaded
        isVerified: false,
        isOnline: false,
        interests: ["💻 Tech", "⛰️ Hiking", "☕ Coffee"]
    }
];

export const useCardStack = () => {
    const [profiles] = useState<UserProfile[]>(MOCK_PROFILES);
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentProfile = profiles[currentIndex];

    const handleSwipe = useCallback((direction: 'left' | 'right' | 'up') => {
        console.log(`Swiped ${direction} on ${currentProfile?.name}`);

        // Simulate moving to next card
        if (currentIndex < profiles.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            alert("No more profiles!");
            // Reset for demo purposes
            setCurrentIndex(0);
        }
    }, [currentIndex, profiles.length, currentProfile]);

    return {
        currentProfile,
        handlePass: () => handleSwipe('left'),
        handleConnect: () => handleSwipe('right'),
        handleSuperLike: () => handleSwipe('up')
    };
};

import { useState } from 'react';

export interface BasicInfo {
    icon: string;
    label: string;
    value: string;
    color: string; // Tailwind color class for icon background
    textColor: string; // Tailwind color class for icon text
}

export interface UserProfile {
    name: string;
    age: number;
    avatar: string;
    location: string;
    distance: string;
    badges: string[];
    stats: {
        likes: string;
        views: string;
        boostActive: boolean;
    };
    about: string;
    basics: BasicInfo[];
    gallery: string[];
    passions: string[];
    prompt: {
        title: string;
        answer: string;
    };
}

const MOCK_PROFILE: UserProfile = {
    name: "Sarah",
    age: 24,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0maLNY1UzH7B7m4b1CSx6Y7z7P9_6Kh_cM3LNiXXF8lHp25dEEFXoqSzQb-F4tcZUJyrGOkfjpGOqbehM4QG74Q0WzwLTJwZ6SDMuTXs-YFmBe2qI2pZd3xX__n5OYzhsocrYUfTQT1xRVzQzcaA0v-eLSqZkmB6xdm-6I8Zc5lQY-ntwTt5YblvhOtoFaelTj_R2P4PoHvb6C6Q9m3QYk5nCynUOwiKHXBX8Zn6OooX8DF1JpAkp8aTajaevyIr2LtQI_L8VLVE",
    location: "New York, NY",
    distance: "2 miles away",
    badges: ["♓ Pisces", "168 cm"],
    stats: {
        likes: "1.2k",
        views: "4.5k",
        boostActive: true
    },
    about: "Designer by day, gamer by night. I love exploring new cafes, finding the best sushi spots in the city, and going on spontaneous weekend trips.\n\nLooking for someone who can keep up with my Mario Kart skills! 🏎️✨",
    basics: [
        { icon: "work", label: "Work", value: "Product Designer", color: "bg-blue-50 dark:bg-blue-900/20", textColor: "text-primary" },
        { icon: "school", label: "Education", value: "NYU Tisch", color: "bg-purple-50 dark:bg-purple-900/20", textColor: "text-purple-500" },
        { icon: "pets", label: "Pets", value: "Has a Dog", color: "bg-pink-50 dark:bg-pink-900/20", textColor: "text-pink-500" },
        { icon: "local_bar", label: "Drinking", value: "Socially", color: "bg-green-50 dark:bg-green-900/20", textColor: "text-green-500" }
    ],
    gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDsuAF_JPCvwlc8zUbjsL59eH1aoiK4vYqlD5SQH0F9uVbccwWbi0jKYvbMNC-Khl7tOtZW5rEnLQoLO1LFU21RQuMXQGSKHY4xqPIw3D10r0RuHilg60oZv2LIz0GJsZznljZHLpqdzZIjNAx5xMXCjn4m_quuuP9wsMn3MoSx8T04YzphQULAU-y5oV6uZO_bWuJ-DOKGAxUsgeT-bG88IQAY52fp8F85Hd5RvGk30TUl7nzA-CxBgC_70NyHdMEcNkmfhSOGg6g",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA4KC-IRJl7K48dT1MjCbINwA5sg2nhBFR0MCGJ-4SCkVUV7oUf-2mWoQ2-uR5naeXLGwq8sV75BOUNScKJS6vdmZwqxqIN9rPG3X8TXYQyUP1m1RxUuePIDk3U16ETtOerkxXGENnEzT_V49tgDbevlVm1FIrm5dqH278KPNb02hu5lFJoyCHc7j9lt8eRPHaEnUA-dk6T2rpwrJDYCTryfS8f7pIh-zLx_h_0ThNf-IuJT0x1_9ZKoRgPuLMDZvvaGX1mlMMreAc",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDFdf7_f8llA8WrC4Sib976FMYVT9eF9RNhHpRtF9rjkzkvnOlpAqjuH32QBchJvX2Nq3FWH7vjFKBKvCPHGq1u5lNwFNIqVcUNiN4wsqGpbvguA20mZWItsjTmm7Wokl2WmDKVEPE2U9SwCBUtCmLTLiqRa6TdXDi9m5Dw1WPS0-Zg6zWJmxhxZFmNWJGGgbvUM2L2elaSatn8dajYCFB3uNTIKSnTz7K53aXWS_4dd0WoxjcYkJDAJhPRqJNCx0r-FAv5qcqtJWA",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAurgJ8bPWwS2cJlhIrUHnb4zSTIr5_fjcpirN8_-lMFQ9jOap1pvQlHfciwCHv8BMfhRBNVhjzKFz68Pv7ns5i7VqlNJ-fAIt_VrJKleWD6gXtXoW--jpGMGzk2JNpU_Jcyt_hhQ_MbpuW4MFGiI2gHQBBazubClm397R7hQXJfPyrPSHsBVM9dDEdVIDQPZOrPbRGfC3mFY-jhsmeEFB3d2aSk-opDvwkxT9IOg6yPnJqU_2J21sy5SdsPO7Sb-krJxKeS8AIFKg"
    ],
    passions: ["Photography 📸", "Sushi 🍣", "Travel ✈️", "Gaming 🎮", "Art Galleries 🎨", "Hiking ⛰️"],
    prompt: {
        title: "A perfect Sunday is...",
        answer: "\"Sleeping in, grabbing a huge iced coffee, and finding a sunny spot in the park to read.\""
    }
};

export const useUserProfile = () => {
    const [profile, setProfile] = useState<UserProfile>(MOCK_PROFILE);

    // Example function to update profile (placeholder)
    const updateAbout = (newAbout: string) => {
        setProfile(prev => ({ ...prev, about: newAbout }));
    };

    return { profile, updateAbout };
};

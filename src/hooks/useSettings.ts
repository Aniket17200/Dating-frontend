import { useState, type ChangeEvent } from 'react';

export interface SettingsState {
    account: {
        displayName: string;
        birthMonth: string;
        birthDay: string;
        birthYear: string;
        email: string;
        phone: string;
        bio: string;
    };
    discovery: {
        distance: number;
        ageRange: [number, number]; // [min, max]
        isGlobal: boolean;
    };
    notifications: {
        newMatches: boolean;
        messages: boolean;
        promotions: boolean;
    };
}

export const useSettings = () => {
    const [settings, setSettings] = useState<SettingsState>({
        account: {
            displayName: "Sarah",
            birthMonth: "March",
            birthDay: "15",
            birthYear: "1999",
            email: "sarah.designer@example.com",
            phone: "+1 (555) 123-4567",
            bio: "Designer by day, gamer by night. I love exploring new cafes, finding the best sushi spots in the city, and going on spontaneous weekend trips."
        },
        discovery: {
            distance: 35,
            ageRange: [22, 30],
            isGlobal: false
        },
        notifications: {
            newMatches: true,
            messages: true,
            promotions: false
        }
    });

    // Handle Text Inputs
    const handleAccountChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setSettings(prev => ({
            ...prev,
            account: { ...prev.account, [name]: value }
        }));
    };

    // Handle Toggles
    const toggleNotification = (key: keyof typeof settings.notifications) => {
        setSettings(prev => ({
            ...prev,
            notifications: { ...prev.notifications, [key]: !prev.notifications[key] }
        }));
    };

    const toggleGlobal = () => {
        setSettings(prev => ({
            ...prev,
            discovery: { ...prev.discovery, isGlobal: !prev.discovery.isGlobal }
        }));
    };

    // Handle Slider
    const handleDistanceChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSettings(prev => ({
            ...prev,
            discovery: { ...prev.discovery, distance: Number(e.target.value) }
        }));
    };

    const saveChanges = () => {
        console.log("Saving settings:", settings);
        alert("Settings Saved Successfully!");
    };

    return {
        settings,
        handleAccountChange,
        toggleNotification,
        toggleGlobal,
        handleDistanceChange,
        saveChanges
    };
};

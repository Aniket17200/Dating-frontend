import { useState } from 'react';

export interface NotificationSetting {
    id: string;
    label: string;
    description: string;
    icon: string;
    iconColor: string; // Tailwind color class
    enabled: boolean;
}

export type NotificationSection = 'push' | 'email';

const INITIAL_PUSH_SETTINGS: NotificationSetting[] = [
    { id: 'newMatches', label: 'New Matches', description: 'Get notified instantly when you find a spark.', icon: 'favorite', iconColor: 'text-secondary', enabled: true },
    { id: 'messages', label: 'Messages', description: 'Receive alerts when matches send you a message.', icon: 'chat_bubble', iconColor: 'text-blue-500', enabled: true },
    { id: 'blindDate', label: 'Blind Date Updates', description: 'Status updates and reminders for scheduled dates.', icon: 'visibility_off', iconColor: 'text-purple-500', enabled: true },
    { id: 'superLikes', label: 'Super Likes & Views', description: 'Know when someone is really interested.', icon: 'star', iconColor: 'text-yellow-500', enabled: false },
];

const INITIAL_EMAIL_SETTINGS: NotificationSetting[] = [
    { id: 'weekly', label: 'Weekly Highlight', description: 'A weekly summary of potential matches and activity.', icon: 'auto_awesome_motion', iconColor: 'text-gray-500', enabled: false },
    { id: 'promos', label: 'Promotions & Tips', description: 'Exclusive premium offers and dating advice.', icon: 'local_offer', iconColor: 'text-green-500', enabled: true },
];

export const useNotificationSettings = () => {
    const [pushSettings, setPushSettings] = useState(INITIAL_PUSH_SETTINGS);
    const [emailSettings, setEmailSettings] = useState(INITIAL_EMAIL_SETTINGS);

    const toggleSetting = (section: NotificationSection, id: string) => {
        if (section === 'push') {
            setPushSettings(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
        } else {
            setEmailSettings(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
        }
    };

    const saveSettings = () => {
        console.log("Saving Push:", pushSettings);
        console.log("Saving Email:", emailSettings);
        alert("Preferences Saved!");
    };

    return {
        pushSettings,
        emailSettings,
        toggleSetting,
        saveSettings
    };
};

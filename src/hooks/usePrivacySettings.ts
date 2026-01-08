import { useState } from 'react';

export interface BlockedUser {
    id: string;
    name: string;
    avatar: string;
    blockedDate: string;
}

export interface Session {
    id: string;
    device: string;
    location: string;
    isActiveNow: boolean;
    lastActive: string;
    icon: string;
}

const MOCK_BLOCKED: BlockedUser[] = [
    { id: '1', name: 'Alex Johnson', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC79sgBWmNnwpJ2AqoqR_kVlZ6kDcv2tAfeVIRCSK2MbEtxHbol7H-ODoo2zw23oF3qXW2s0J38W0BOBREVvA7kJCC5ehjL4BG503ciDP_gjQkdkZFP--0n0WnhtQtwvyoI5pvYMy2790LlT5p-3vZhdh8EMOSX4YdUP7MdY8y7HuYTv27U4TQjUP3wwCzbj5zhAgQUZo4DgdJfG2h2EVQR454uf7ikTXX0guM-XhukEZl8qZRmOPNxQlrVM70PnFUNZVwlIMIxv7A', blockedDate: 'Mar 12, 2023' },
    { id: '2', name: 'Marcus Chen', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrNimP9sYHtTJoX2cvXUMqtySo-4Q8AjfWApwlsA5g2WdyYL-ErpWzeAaWl7vRkBVuiUSbc-H5Wy6ZFCD91e2pbK6m0ziKRL9Qz3iqoBekBD1LGDVHR3OkdEa8z8SPWjmnQLofbPygTIzF-LrA-1CyjOB2wcmz91lxdZcUsAp8ad4D4_F1_W_wnyU5t6vHaS-fEoULOxFphDD_AoA_7yje4K8D7W3-wg__FHS9ZR0-jV48P3qWBi4dF3WDMF2KMvvXXIjwnzALdiU', blockedDate: 'Feb 05, 2023' },
];

const MOCK_SESSIONS: Session[] = [
    { id: '1', device: 'MacBook Pro 14"', location: 'San Francisco, CA', isActiveNow: true, lastActive: 'Now', icon: 'laptop_mac' },
    { id: '2', device: 'iPhone 13 Pro', location: 'San Francisco, CA', isActiveNow: false, lastActive: '2h ago', icon: 'smartphone' },
];

export const usePrivacySettings = () => {
    const [visibility, setVisibility] = useState({
        isPublic: false,
        isIncognito: false,
        activityStatus: 'matches' // 'everyone', 'matches', 'nobody'
    });

    const [dataPermissions, setDataPermissions] = useState({
        shareActivity: true,
        personalizedAds: false
    });

    const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>(MOCK_BLOCKED);
    const [sessions, setSessions] = useState<Session[]>(MOCK_SESSIONS);

    const toggleVisibility = (key: keyof typeof visibility) => {
        setVisibility(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const setActivityStatus = (status: string) => {
        setVisibility(prev => ({ ...prev, activityStatus: status }));
    };

    const toggleDataPermission = (key: keyof typeof dataPermissions) => {
        setDataPermissions(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const unblockUser = (id: string) => {
        setBlockedUsers(prev => prev.filter(u => u.id !== id));
    };

    const logoutSession = (id: string) => {
        setSessions(prev => prev.filter(s => s.id !== id));
    };

    const saveSettings = () => {
        console.log({ visibility, dataPermissions });
        alert("Privacy Settings Saved!");
    };

    return {
        visibility,
        dataPermissions,
        blockedUsers,
        sessions,
        toggleVisibility,
        setActivityStatus,
        toggleDataPermission,
        unblockUser,
        logoutSession,
        saveSettings
    };
};

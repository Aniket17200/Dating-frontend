import { useState, useMemo } from 'react';
import { MOCK_MATCHES } from '../types/matches';

export type FilterType = 'all' | 'unread' | 'online' | 'nearby';

export const useMatchFilter = () => {
    const [activeFilter, setActiveFilter] = useState<FilterType>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredMatches = useMemo(() => {
        let matches = [...MOCK_MATCHES];

        // 1. Filter by search query
        if (searchQuery) {
            matches = matches.filter(m =>
                m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                m.job.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // 2. Filter by category
        switch (activeFilter) {
            case 'unread':
                return matches.filter(m => m.hasUnread);
            case 'online':
                return matches.filter(m => m.status === 'online');
            case 'nearby':
                // Simulating nearby logic based on static data
                return matches.filter(m => m.status === 'active');
            default:
                return matches;
        }
    }, [activeFilter, searchQuery]);

    return {
        matches: filteredMatches,
        activeFilter,
        setActiveFilter,
        searchQuery,
        setSearchQuery,
        totalNew: MOCK_MATCHES.filter(m => m.status === 'new').length
    };
};

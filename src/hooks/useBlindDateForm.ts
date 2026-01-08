import { useState } from 'react';

export interface DateOption {
    day: string;
    date: string;
    fullDate: string;
}

export interface LocationOption {
    id: string;
    name: string;
    desc: string;
    rating: string;
    distance: string;
    img: string;
    type: string;
}

const DATES: DateOption[] = [
    { day: 'FRI', date: '24', fullDate: '2023-11-24' },
    { day: 'SAT', date: '25', fullDate: '2023-11-25' },
    { day: 'SUN', date: '26', fullDate: '2023-11-26' },
    { day: 'MON', date: '27', fullDate: '2023-11-27' },
    { day: 'TUE', date: '28', fullDate: '2023-11-28' },
];

const LOCATIONS: LocationOption[] = [
    { id: '1', name: 'The Grind Cafe', desc: 'Quiet • Good for talking', rating: '4.8 ★', distance: '0.4 mi', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsuAF_JPCvwlc8zUbjsL59eH1aoiK4vYqlD5SQH0F9uVbccwWbi0jKYvbMNC-Khl7tOtZW5rEnLQoLO1LFU21RQuMXQGSKHY4xqPIw3D10r0RuHilg60oZv2LIz0GJsZznljZHLpqdzZIjNAx5xMXCjn4m_quuuP9wsMn3MoSx8T04YzphQULAU-y5oV6uZO_bWuJ-DOKGAxUsgeT-bG88IQAY52fp8F85Hd5RvGk30TUl7nzA-CxBgC_70NyHdMEcNkmfhSOGg6g', type: 'Cafe' },
    { id: '2', name: 'Skyline Lounge', desc: 'Great View • Classy', rating: '4.9 ★', distance: '1.2 mi', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4KC-IRJl7K48dT1MjCbINwA5sg2nhBFR0MCGJ-4SCkVUV7oUf-2mWoQ2-uR5naeXLGwq8sV75BOUNScKJS6vdmZwqxqIN9rPG3X8TXYQyUP1m1RxUuePIDk3U16ETtOerkxXGENnEzT_V49tgDbevlVm1FIrm5dqH278KPNb02hu5lFJoyCHc7j9lt8eRPHaEnUA-dk6T2rpwrJDYCTryfS8f7pIh-zLx_h_0ThNf-IuJT0x1_9ZKoRgPuLMDZvvaGX1mlMMreAc', type: 'Bar' },
    { id: '3', name: 'Riverside Walk', desc: 'Scenic • Romantic', rating: '4.7 ★', distance: '2.0 mi', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFdf7_f8llA8WrC4Sib976FMYVT9eF9RNhHpRtF9rjkzkvnOlpAqjuH32QBchJvX2Nq3FWH7vjFKBKvCPHGq1u5lNwFNIqVcUNiN4wsqGpbvguA20mZWItsjTmm7Wokl2WmDKVEPE2U9SwCBUtCmLTLiqRa6TdXDi9m5Dw1WPS0-Zg6zWJmxhxZFmNWJGGgbvUM2L2elaSatn8dajYCFB3uNTIKSnTz7K53aXWS_4dd0WoxjcYkJDAJhPRqJNCx0r-FAv5qcqtJWA', type: 'Park' },
];

export const useBlindDateForm = () => {
    const [selectedDate, setSelectedDate] = useState<string>(DATES[0].fullDate);
    const [selectedTime, setSelectedTime] = useState<string>('evening');
    const [selectedBudget, setSelectedBudget] = useState<string>('$$');
    const [selectedLocation, setSelectedLocation] = useState<string>(LOCATIONS[1].id); // Default to Skyline
    const [dealbreaker, setDealbreaker] = useState<string>('');

    // Multi-select for vibes
    const [selectedVibes, setSelectedVibes] = useState<string[]>(['☕ Casual Coffee', '🍷 Drinks']);

    const toggleVibe = (vibe: string) => {
        setSelectedVibes(prev =>
            prev.includes(vibe) ? prev.filter(v => v !== vibe) : [...prev, vibe]
        );
    };

    const handleSubmit = () => {
        const formData = {
            date: selectedDate,
            time: selectedTime,
            budget: selectedBudget,
            location: selectedLocation,
            vibes: selectedVibes,
            dealbreaker
        };
        console.log("Submitting Date Request:", formData);
        alert(`Blind Date Requested!\n\nDetails:\nDate: ${formData.date}\nTime: ${formData.time}\nLocation: ${LOCATIONS.find(l => l.id === formData.location)?.name}\nVibes: ${formData.vibes.join(', ')}`);
    };

    return {
        dates: DATES,
        locations: LOCATIONS,
        formState: { selectedDate, selectedTime, selectedBudget, selectedLocation, selectedVibes, dealbreaker },
        setters: { setSelectedDate, setSelectedTime, setSelectedBudget, setSelectedLocation, setDealbreaker, toggleVibe },
        handleSubmit
    };
};

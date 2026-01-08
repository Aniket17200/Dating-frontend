import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const usePhoneSignup = () => {
    const navigate = useNavigate();
    const [phone, setPhone] = useState('');
    const [countryCode] = useState('+1');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        // Allow only numbers and formatting characters
        if (/^[\d\s()-]*$/.test(value)) {
            setPhone(value);
            setError('');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Basic validation
        const cleanPhone = phone.replace(/\D/g, '');
        if (cleanPhone.length < 10) {
            setError('Please enter a valid phone number');
            return;
        }

        setIsLoading(true);
        setError('');

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            console.log('Phone submitted:', { countryCode, phone });
            navigate('/otp');
        }, 1500);
    };

    return {
        phone,
        countryCode,
        isLoading,
        error,
        handlePhoneChange,
        handleSubmit
    };
};

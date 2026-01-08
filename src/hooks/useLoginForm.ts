import { useState, ChangeEvent, FormEvent } from 'react';

export const useLoginForm = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { value, name } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const togglePasswordVisibility = () => {
        setShowPassword(prev => !prev);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        console.log("Logging in with:", formData);
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsLoading(false);
        alert("Login logic executed!");
    };

    return {
        formData,
        showPassword,
        isLoading,
        handleChange,
        togglePasswordVisibility,
        handleSubmit
    };
};

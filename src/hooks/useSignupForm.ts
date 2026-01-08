import { useState, useEffect } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export const useSignupForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [uiState, setUiState] = useState({
        showPassword: false,
        showConfirm: false,
        isSubmitting: false,
    });

    const [passwordStrength, setPasswordStrength] = useState(0);

    // Calculate password strength
    useEffect(() => {
        const pwd = formData.password;
        let score = 0;
        if (!pwd) {
            setPasswordStrength(0);
            return;
        }
        if (pwd.length > 8) score += 1;
        if (/[A-Z]/.test(pwd)) score += 1;
        if (/[0-9]/.test(pwd)) score += 1;
        if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
        setPasswordStrength(score);
    }, [formData.password]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const toggleVisibility = (field: "showPassword" | "showConfirm") => {
        setUiState((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setUiState((prev) => ({ ...prev, isSubmitting: true }));
        // Simulate API
        setTimeout(() => {
            console.log("Submitting:", formData);
            setUiState((prev) => ({ ...prev, isSubmitting: false }));
            // alert("Success!");
            navigate('/email-verification');
        }, 1500);
    };

    return {
        formData,
        uiState,
        passwordStrength,
        handleChange,
        toggleVisibility,
        handleSubmit,
    };
};

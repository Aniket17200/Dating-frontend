import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { ChangeEvent, FormEvent } from "react";

interface ProfileData {
    fullName: string;
    age: string;
    gender: string;
    bio: string;
    location: string;
}

export const useProfileForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<ProfileData>({
        fullName: "",
        age: "",
        gender: "Woman", // Default selection
        bio: "",
        location: "", // Store formatted location string
    });

    const [mainPhoto, setMainPhoto] = useState<string | null>(null);
    const [highlightPhotos, setHighlightPhotos] = useState<(string | null)[]>(new Array(6).fill(null));
    const [locationStatus, setLocationStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    // Auto-detect location on mount (optional, or trigger by user)
    useEffect(() => {
        detectLocation();
    }, []);

    const detectLocation = () => {
        if (!navigator.geolocation) {
            setLocationStatus('error');
            return;
        }

        setLocationStatus('loading');
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                // Ideally, we would reverse geocode here. 
                // For now, we'll store coordinates or a placeholder if no API available.
                // Simulating a reverse geocode for the UI:
                try {
                    // Start with coordinates as fallback
                    // let locString = `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;

                    // Simple reverse geocode fetch (using a free API or mock)
                    // For this purpose, we will just say "Detected Location" + coords 
                    // unless we use a real API. Let's use coordinates for accuracy 
                    // and formatting for display.
                    // Or detection success message.

                    setFormData(prev => ({ ...prev, location: `Lat: ${latitude.toFixed(2)}, Long: ${longitude.toFixed(2)}` }));
                    setLocationStatus('success');

                } catch (error) {
                    setFormData(prev => ({ ...prev, location: "Unknown Location" }));
                    setLocationStatus('error');
                }
            },
            () => {
                setLocationStatus('error');
            }
        );
    };

    // Character count for bio
    const bioLimit = 250;
    const bioCount = formData.bio.length;

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        // Bio specific logic for limit
        if (name === "bio" && value.length > bioLimit) return;

        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleGenderSelect = (gender: string) => {
        setFormData((prev) => ({ ...prev, gender }));
    };

    const handlePhotoUpload = (file: File) => {
        // Create a local URL for preview
        const objectUrl = URL.createObjectURL(file);
        setMainPhoto(objectUrl);
        // In a real app, we would upload 'file' to a server here
    };

    const handleHighlightUpload = (index: number, file: File) => {
        const objectUrl = URL.createObjectURL(file);
        setHighlightPhotos((prev) => {
            const newPhotos = [...prev];
            newPhotos[index] = objectUrl;
            return newPhotos;
        });
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        console.log("Submitting Profile:", { ...formData, mainPhoto });
        // alert("Profile Saved!");
        navigate('/profile-feed');
    };

    return {
        formData,
        mainPhoto,
        highlightPhotos,
        bioCount,
        bioLimit,
        locationStatus,
        handleChange,
        handleGenderSelect,
        handlePhotoUpload,
        handleHighlightUpload,
        detectLocation, // Expose if we want a manual retry button
        handleSubmit,
    };
};

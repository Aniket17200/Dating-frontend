import { useState, useRef, useEffect } from 'react';
import { MOCK_CHATS, CURRENT_USER_ID } from '../types/chat';
import type { ChatThread, Message } from '../types/chat';

export const useChatSystem = () => {
    const [chats, setChats] = useState<ChatThread[]>(MOCK_CHATS);
    const [activeChatId, setActiveChatId] = useState<number | null>(1); // Default to Sasha
    const [inputText, setInputText] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const activeChat = chats.find(c => c.id === activeChatId) || null;

    // Auto-scroll to bottom of chat
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [activeChat?.messages]);

    const sendMessage = () => {
        if (!inputText.trim() || !activeChatId) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            senderId: CURRENT_USER_ID,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isRead: false,
            type: 'text'
        };

        setChats(prev => prev.map(chat => {
            if (chat.id === activeChatId) {
                return {
                    ...chat,
                    messages: [...chat.messages, newMessage],
                    lastMessage: newMessage.text,
                    lastMessageTime: "Now"
                };
            }
            return chat;
        }));

        setInputText("");
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return {
        chats,
        activeChat,
        activeChatId,
        setActiveChatId,
        inputText,
        setInputText,
        sendMessage,
        handleKeyPress,
        messagesEndRef
    };
};

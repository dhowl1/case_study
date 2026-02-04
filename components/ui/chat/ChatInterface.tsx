'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageBubble } from './MessageBubble';
import { ProductCard } from './ProductCard';
import { Send, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
// import { ProductCard } from './ProductCard'; // Will use later

interface Message {
    id: string;
    role: 'user' | 'agent';
    content: string;
    timestamp: string;
    product?: {
        id: string;
        title: string;
        price: number;
        imageUrl: string;
        inStock: boolean;
        partNumber: string;
        shouldDisplay?: boolean;
    };
}

export function ChatInterface() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'agent',
            content: "Hi! I'm your PartSelect assistant! What can I do for you today?",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;

        const newUserMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: inputValue,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, newUserMessage]);
        setInputValue('');
        setIsTyping(true);

        // Find the last product shown in the chat to use as context
        const lastProductMessage = messages.slice().reverse().find(m => m.product);
        const context = lastProductMessage?.product ? {
            previousPart: lastProductMessage.product.partNumber
        } : undefined;

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: newUserMessage.content,
                    context
                }),
            });

            if (!response.ok) throw new Error('Failed to fetch response');

            const data = await response.json();

            const newAgentMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'agent',
                content: data.content,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                product: data.product
            };

            setMessages(prev => [...prev, newAgentMessage]);
        } catch (error) {
            console.error(error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'agent',
                content: "I'm sorry, I'm having trouble connecting to the server right now.",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-60px)] md:h-[700px] w-full max-w-[800px] mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 mt-4 overflow-hidden">


            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-white space-y-6 scroll-smooth">
                {messages.map((msg) => (
                    <div key={msg.id}>
                        <MessageBubble
                            role={msg.role}
                            content={msg.content}
                            timestamp={msg.timestamp}
                        />
                        {msg.product && msg.product.shouldDisplay !== false && (
                            <div className="flex justify-start ml-1 mb-6">
                                <ProductCard {...msg.product} />
                            </div>
                        )}
                    </div>
                ))}
                {isTyping && (
                    <MessageBubble role="agent" content="" isTyping={true} />
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white">
                <div className="max-w-[800px] mx-auto relative">
                    <input
                        type="text"
                        className="w-full bg-gray-50 rounded-full px-5 py-3.5 pr-12 text-[15px] outline-none text-gray-700 placeholder-gray-400 focus:bg-gray-100 focus:ring-1 focus:ring-gray-200 transition-all shadow-sm"
                        placeholder="Message PartSelect Assistant..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={!inputValue.trim()}
                        className={cn(
                            "absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full transition-all duration-200",
                            inputValue.trim()
                                ? "bg-brand-blue text-white shadow-md hover:bg-brand-blue-light hover:scale-105"
                                : "bg-gray-200 text-gray-400 cursor-not-allowed"
                        )}
                    >
                        <Send className="w-4 h-4 ml-0.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}

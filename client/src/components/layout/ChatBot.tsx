'use client';
import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, User, Bot, ChevronDown } from 'lucide-react';

interface Message {
    id: number;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}

const FAQ_DATA = [
    {
        question: "C'est quoi SAFEE ?",
        answer: "SAFEE est une plateforme sécurisée dédiée à la lutte contre les Violences Basées sur le Genre (VBG) à Labé. Nous offrons un système de signalement anonyme et une orientation vers des professionnels."
    },
    {
        question: "Le signalement est-il anonyme ?",
        answer: "Oui, absolument. Vous pouvez choisir de rester totalement anonyme. Vos données sont cryptées et seul le personnel autorisé peut y accéder pour vous aider."
    },
    {
        question: "Comment utiliser le bouton d'urgence ?",
        answer: "Le bouton SOS (rouge) en haut de la page vous permet d'appeler immédiatement la police ou les secours, et propose une sortie rapide du site pour votre sécurité."
    },
    {
        question: "Où trouver de l'aide à Labé ?",
        answer: "Consultez notre rubrique 'Annuaire' pour voir la liste des ONG, médecins et avocats partenaires situés à Labé et aux alentours."
    }
];

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "Bonjour ! Je suis l'assistant SAFEE. Comment puis-je vous aider aujourd'hui ?",
            sender: 'bot',
            timestamp: new Date()
        }
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const [inputValue, setInputValue] = useState('');

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen]);

    const handleSendMessage = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!inputValue.trim()) return;

        const userMsg: Message = {
            id: Date.now(),
            text: inputValue,
            sender: 'user',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');

        // Generic bot response for custom input
        setTimeout(() => {
            const botMsg: Message = {
                id: Date.now() + 1,
                text: "Merci pour votre message. Pour une réponse précise, n'hésitez pas à utiliser les boutons de questions fréquentes ci-dessus ou à contacter nos services d'urgence si nécessaire.",
                sender: 'bot',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMsg]);
        }, 800);
    };

    const handleQuestionClick = (question: string, answer: string) => {
        const userMsg: Message = {
            id: Date.now(),
            text: question,
            sender: 'user',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMsg]);

        // Bot response after a short delay
        setTimeout(() => {
            const botMsg: Message = {
                id: Date.now() + 1,
                text: answer,
                sender: 'bot',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMsg]);
        }, 600);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[70] flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 w-[350px] sm:w-[400px] h-[500px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
                    {/* Header */}
                    <div className="bg-teal-600 p-4 text-white flex justify-between items-center shadow-md">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                <Bot size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">Assistant SAFEE</h3>
                                <span className="text-[10px] opacity-80 flex items-center gap-1">
                                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                    En ligne (IA)
                                </span>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-1 hover:bg-white/20 rounded-full transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950/50">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user'
                                    ? 'bg-teal-600 text-white rounded-tr-none'
                                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm border border-slate-100 dark:border-slate-700 rounded-tl-none'
                                    }`}>
                                    {msg.text}
                                    <div className={`text-[9px] mt-1 opacity-60 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Questions (Actions) */}
                    <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">Questions fréquentes</p>
                        <div className="flex flex-wrap gap-2">
                            {FAQ_DATA.map((item, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleQuestionClick(item.question, item.answer)}
                                    className="text-xs px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-900/30 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 rounded-xl transition-all border border-slate-200 dark:border-slate-700 text-left"
                                >
                                    {item.question}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Input Area */}
                    <form
                        onSubmit={handleSendMessage}
                        className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2"
                    >
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Tapez votre message..."
                            className="flex-1 bg-white dark:bg-slate-800 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                        />
                        <button
                            type="submit"
                            disabled={!inputValue.trim()}
                            className={`p-2 bg-teal-600 text-white rounded-xl transition-all ${!inputValue.trim() ? 'opacity-50 cursor-not-allowed' : 'hover:bg-teal-700 active:scale-95'}`}
                        >
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            )}

            {/* Bubble Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 ${isOpen
                    ? 'bg-slate-200 text-slate-600'
                    : 'bg-teal-600 text-white animate-bounce'
                    }`}
            >
                {isOpen ? <ChevronDown size={28} /> : <MessageCircle size={28} />}
            </button>
        </div>
    );
}

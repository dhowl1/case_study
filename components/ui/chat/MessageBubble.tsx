import { cn } from "@/lib/utils";
import { User, Bot } from "lucide-react";

interface MessageBubbleProps {
    role: "user" | "agent";
    content: string;
    timestamp?: string;
    isTyping?: boolean;
}

export function MessageBubble({ role, content, timestamp, isTyping }: MessageBubbleProps) {
    const isUser = role === "user";

    return (
        <div className={cn("flex w-full mb-4 transition-all", isUser ? "justify-end" : "justify-start")}>
            <div className={cn("flex flex-col max-w-[85%] md:max-w-[75%]", isUser ? "items-end" : "items-start")}>

                {/* Bubble Content */}
                <div className={cn(
                    "px-5 py-3 rounded-2xl text-[15px] leading-relaxed",
                    isUser
                        ? "bg-brand-blue text-white rounded-br-sm"
                        : "bg-gray-100 text-gray-800 rounded-bl-sm"
                )}>
                    {isTyping ? (
                        <div className="flex gap-1.5 items-center h-6 px-1">
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                        </div>
                    ) : (
                        <p className="whitespace-pre-wrap">{content}</p>
                    )}
                </div>

                {/* Timestamp */}
                {!isTyping && timestamp && (
                    <span className="text-[10px] text-gray-400 mt-1 px-1">
                        {timestamp}
                    </span>
                )}
            </div>
        </div>
    );
}

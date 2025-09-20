"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";

type Message = {
  role: "user" | "bot";
  content: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content:
        "Welcome to KaiaGuard! How can I help you optimize your DeFi yield today?",
    },
  ]);
  const [input, setInput] = useState("");
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = () => {
    if (input.trim() === "") return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);

    // Simulate bot response for now
    setTimeout(() => {
        const botMessage: Message = { role: 'bot', content: 'I am processing your request...' };
        setMessages(prev => [...prev, botMessage]);
    }, 500);

    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
             viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);


  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-muted/20">
       <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${
                message.role === "user" ? "justify-end" : ""
              }`}
            >
              {message.role === "bot" && (
                <div className="p-2 rounded-full bg-primary/10 border border-primary/20">
                  <Bot className="w-6 h-6 text-primary" />
                </div>
              )}
              <div
                className={`p-3 rounded-lg border max-w-lg ${
                  message.role === "user"
                    ? "bg-primary/10 text-right"
                    : "bg-card"
                }`}
              >
                <p className={`font-bold ${message.role === 'bot' ? '' : 'hidden'}`}>
                  {message.role === "bot" ? "KaiaGuard" : "You"}
                </p>
                <p>{message.content}</p>
                 {index === 0 && (
                  <p className="text-xs text-muted-foreground mt-2">
                    You can ask me to find the best yields, assess protocol risks, or
                    set your investment strategy.
                  </p>
                )}
              </div>
              {message.role === "user" && (
                <div className="p-2 rounded-full bg-muted border">
                  <User className="w-6 h-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 bg-background border-t">
        <Card>
          <CardContent className="p-2">
            <div className="flex items-center gap-2">
              <Textarea
                placeholder="Ask me anything about your DeFi portfolio..."
                className="min-h-0 resize-none border-0 shadow-none focus-visible:ring-0"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button onClick={handleSendMessage}>Send</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

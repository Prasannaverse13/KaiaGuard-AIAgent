"use client";

import { Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";

export default function ChatPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-muted/20">
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-full bg-primary/10 border border-primary/20">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <div className="p-3 rounded-lg bg-card border">
              <p className="font-bold">KaiaGuard</p>
              <p>
                Welcome to KaiaGuard! How can I help you optimize your DeFi
                yield today?
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                You can ask me to find the best yields, assess protocol risks, or
                set your investment strategy.
              </p>
            </div>
          </div>
        </div>
      </ScrollArea>
      <div className="p-4 bg-background border-t">
        <Card>
          <CardContent className="p-2">
            <div className="flex items-center gap-2">
              <Textarea
                placeholder="Ask me anything about your DeFi portfolio..."
                className="min-h-0 resize-none border-0 shadow-none focus-visible:ring-0"
              />
              <Button>Send</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

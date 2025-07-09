"use client"

// Landing page, restricted chat with default prompts

import { ChatContainer, ChatForm, ChatMessages } from "@/components/ui/chat";
import { MessageInput } from "@/components/ui/message-input";
import { MessageList } from "@/components/ui/message-list";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  LineChart,
  Lock,
  MessageSquare,
  MoveDown,
} from "lucide-react";
import Link from "next/link";
import Popup from "./popup";
import { useState } from "react";

import { useChat } from "@ai-sdk/react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit, stop, append } =
    useChat({
      api: "http://localhost:8000/api/chatbot/query/",
      streamProtocol: "text",
        body: {
            user_id: "00000000-0000-0000-0000-000000000000", // Use a default user ID
            profile_id: "00000000-0000-0000-0000-000000000001", // Use a default profile ID 
        },
        id: "new-chat", // Use a default session ID
    });
  const lastMessage = messages.at(-1);
  const isEmpty = messages.length === 0;
  const isTyping = lastMessage?.role === "user";
  const [showPopup, setShowPopup] = useState(true); // Set this to false to prevent popup

  return (
    <>
    <main className="min-h-dvh">
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/100 px-6 pb-16 pt-24 sm:pt-32">
        <div className="bg-grid-white/10 absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="container relative mx-auto max-w-5xl">
          <div className="text-center">
            <h1 className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl sm:leading-[1.4]">
              AI-Powered Stock Market Insights
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Make informed investment decisions with real-time AI analysis,
              personalized insights, and market trends at your fingertips.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-6 md:flex-row ">
              <Button asChild size="lg" className="group">
                <Link href="/register" className="flex items-center gap-1">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 transition-all group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/about">Learn more</Link>
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mx-auto mt-20 grid max-w-lg grid-cols-1 gap-8 sm:max-w-none sm:grid-cols-3">
            <Card className="flex flex-col items-center text-center">
              <CardHeader className="flex flex-col items-center">
                <MessageSquare className="h-12 w-12 text-primary" />
                <h3 className="mt-6 text-xl font-semibold">
                  AI Chat Assistant
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get instant answers to your investment questions with our
                  AI-powered chat assistant.
                </p>
              </CardContent>
            </Card>
            <Card className="flex flex-col items-center text-center">
              <CardHeader className="flex flex-col items-center">
                <LineChart className="h-12 w-12 text-primary" />
                <h3 className="mt-6 text-xl font-semibold">Market Analysis</h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Real-time market trends and analysis to help you make informed
                  decisions.
                </p>
              </CardContent>
            </Card>
            <Card className="flex flex-col items-center text-center">
              <CardHeader className="flex flex-col items-center">
                <Lock className="h-12 w-12 text-primary" />
                <h3 className="mt-6 text-xl font-semibold">Secure & Private</h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Your data is encrypted and secure, ensuring your privacy at
                  all times.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <MoveDown className="mx-auto size-10 animate-bounce" />

      {/* Demo Chat Section */}
      <section className="bg-background px-6 py-24">
        <div className="container mx-auto max-w-2xl">
          <Card>
            <CardHeader>
              <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight">
                  Try Our AI Assistant
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Ask questions about stocks, market trends, or investment
                  strategies.
                </p>
              </div>
            </CardHeader>

            <CardContent>
              <div className="mt-12">
                <ChatContainer className="mx-auto max-w-[600px]">
                  {isEmpty && (
                    <PromptSuggestions
                      append={append}
                      suggestions={[
                        "What is the current stock price of Apple?",
                        "Tell me about the latest market trends.",
                        "How is Tesla performing today?",
                      ]}
                    />
                  )}

                  {!isEmpty ? (
                    <ChatMessages messages={messages}>
                      <MessageList messages={messages} isTyping={isTyping} />
                    </ChatMessages>
                  ) : null}

                  <ChatForm
                    className="mt-10"
                    isPending={isTyping}
                    handleSubmit={handleSubmit}
                  >
                    {() => (
                      <MessageInput
                        value={input}
                        onChange={handleInputChange}
                        allowAttachments={false}
                        stop={stop}
                        isGenerating={isTyping}
                      />
                    )}
                  </ChatForm>
                </ChatContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
    {showPopup && <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"/>}
    {showPopup && <div className="fixed inset-0 flex justify-center items-center z-50">
      <div>
        <Popup onConfirm={() => {setShowPopup(false)}}/>
      </div>
    </div>}
  </>
  );
}

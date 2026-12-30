"use client";

import dynamic from "next/dynamic";
import { useChat } from "@/components/site/chatStore";

// Most visitors never open the chat, so its code only loads when they do.
const ChatPanel = dynamic(() => import("@/components/site/ChatPanel").then((module) => module.ChatPanel), { ssr: false });

export function ChatWidget() {
  const { open } = useChat();
  return open ? <ChatPanel /> : null;
}

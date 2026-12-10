"use client";

import { OPEN_CHAT_EVENT } from "@/lib/chat-constants";

export default function OpenChatButton({
  label,
  prompt,
  className = "",
}: {
  label: string;
  prompt?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
        }
      }}
      className={className}
    >
      {label}
    </button>
  );
}

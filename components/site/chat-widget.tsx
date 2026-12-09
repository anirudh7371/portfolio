"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ChatIcon,
  SendIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  XIcon,
} from "./icons";
import { useLanguage } from "./language-provider";

type ChatRole = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  assistantMessageId?: string;
};

const STORAGE_KEY = "site-chat-state-v1";

function createSessionId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `visitor-${Date.now()}`;
}

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as ChatMessage;
  return (
    typeof message.id === "string" &&
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string"
  );
}

export function ChatWidget() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [tipSeen, setTipSeen] = useState(false);
  const [sessionId, setSessionId] = useState(createSessionId);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      role: "assistant",
      content: t("chat.welcome"),
    },
  ]);
  const [hydrated, setHydrated] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [feedbackState, setFeedbackState] = useState<Record<string, "UP" | "DOWN">>({});
  const messageContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as { sessionId?: string; messages?: unknown };
        if (typeof parsed.sessionId === "string" && parsed.sessionId.length > 0) {
          setSessionId(parsed.sessionId);
        }
        if (Array.isArray(parsed.messages)) {
          const validMessages = parsed.messages.filter(isChatMessage).slice(-30);
          if (validMessages.length > 0) {
            setMessages(validMessages);
          }
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ sessionId, messages: messages.slice(-30) }),
    );
  }, [hydrated, messages, sessionId]);

  useEffect(() => {
    if (isOpen || tipSeen || window.sessionStorage.getItem("site-chat-tip")) return;
    if (window.matchMedia("(max-width: 720px)").matches) return;
    const show = window.setTimeout(() => {
      setShowTip(true);
      window.sessionStorage.setItem("site-chat-tip", "1");
    }, 2400);
    const hide = window.setTimeout(() => setShowTip(false), 8400);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [isOpen, tipSeen]);

  useEffect(() => {
    if (!messageContainerRef.current) return;
    messageContainerRef.current.scrollTop = messageContainerRef.current.scrollHeight;
  }, [messages, isOpen, isSending]);

  function toggleOpen() {
    setIsOpen((value) => {
      if (!value) {
        setShowTip(false);
        setTipSeen(true);
      }
      return !value;
    });
  }

  function resetChat() {
    setError(null);
    setFeedbackState({});
    setSessionId(createSessionId());
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        content: t("chat.welcome"),
      },
    ]);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = input.trim();

    if (!question || isSending) return;

    setError(null);
    setIsSending(true);
    setInput("");

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: question,
    };
    setMessages((current) => [...current, userMessage]);

    try {
      const response = await fetch("/api/chat/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, visitorSessionId: sessionId }),
      });

      if (!response.ok) {
        setError(t("chat.error"));
        return;
      }

      const json = await response.json();
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: json.data?.answer ?? t("chat.error"),
          assistantMessageId: json.data?.assistantMessageId,
        },
      ]);
    } catch {
      setError(t("chat.error"));
    } finally {
      setIsSending(false);
    }
  }

  async function sendFeedback(messageId: string, feedback: "UP" | "DOWN") {
    if (!messageId) return;

    setFeedbackState((current) => ({ ...current, [messageId]: feedback }));

    try {
      await fetch("/api/chat/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messageId, feedback }),
      });
    } catch {
      return;
    }
  }

  return (
    <div className="s-chat">
      {isOpen ? (
        <section className="s-chat-panel" aria-label={t("chat.title")}>
          <header className="s-chat-head">
            <div>
              <h2>{t("chat.title")}</h2>
              <p>{t("chat.subtitle")}</p>
            </div>
            <div className="s-chat-head-actions">
              <button type="button" className="s-chat-reset" onClick={resetChat}>
                {t("chat.reset")}
              </button>
              <button type="button" className="s-chat-icon-btn" aria-label={t("chat.close")} onClick={toggleOpen}>
                <XIcon />
              </button>
            </div>
          </header>

          <div ref={messageContainerRef} className="s-chat-messages" aria-live="polite">
            {messages.map((message) => (
              <article
                key={message.id}
                className={`s-chat-bubble ${
                  message.role === "assistant" ? "s-chat-bubble--assistant" : "s-chat-bubble--user"
                }`}
              >
                <p>{message.id.startsWith("welcome") ? t("chat.welcome") : message.content}</p>

                {message.role === "assistant" && message.assistantMessageId ? (
                  <div className="s-chat-feedback-row">
                    <button
                      type="button"
                      className="s-chat-feedback-btn"
                      data-active={feedbackState[message.assistantMessageId] === "UP"}
                      aria-label={t("chat.helpful")}
                      onClick={() => sendFeedback(message.assistantMessageId as string, "UP")}
                    >
                      <ThumbsUpIcon />
                    </button>
                    <button
                      type="button"
                      className="s-chat-feedback-btn"
                      data-active={feedbackState[message.assistantMessageId] === "DOWN"}
                      aria-label={t("chat.unhelpful")}
                      onClick={() => sendFeedback(message.assistantMessageId as string, "DOWN")}
                    >
                      <ThumbsDownIcon />
                    </button>
                  </div>
                ) : null}
              </article>
            ))}

            {isSending ? (
              <div className="s-chat-bubble s-chat-bubble--assistant s-chat-thinking">
                <span className="sr-only">{t("chat.thinking")}</span>
                <i />
                <i />
                <i />
              </div>
            ) : null}
          </div>

          {error ? <p className="s-chat-error" role="alert">{error}</p> : null}

          <form className="s-chat-form" onSubmit={onSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t("chat.placeholder")}
              maxLength={500}
              aria-label={t("chat.placeholder")}
            />
            <button type="submit" className="s-chat-send" disabled={isSending || !input.trim()} aria-label={t("chat.send")}>
              <SendIcon />
            </button>
          </form>
        </section>
      ) : (
        <div className="s-chat-tip" data-show={showTip} role="status">
          {t("chat.tooltip")}
        </div>
      )}

      <button
        type="button"
        className="s-chat-btn"
        aria-label={isOpen ? t("chat.close") : t("chat.open")}
        aria-expanded={isOpen}
        onClick={toggleOpen}
      >
        {isOpen ? <XIcon /> : <ChatIcon />}
        {!isOpen ? <span className="s-chat-dot" /> : null}
      </button>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarCheck,
  FaPaperPlane,
  FaRedoAlt,
  FaRobot,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";

const WHATSAPP_NUMBER = "919103554208";

const QUICK_PROMPTS = [
  "PhD & Master's Research Papers",
  "IEEE / Scopus / SCI Publications",
  "Webhead Academy Training Programs",
  "Enterprise AI & Contact Offices",
];

const INITIAL_MESSAGE = {
  id: "welcome",
  sender: "bot",
  text: "Hi! I'm the Webhead AI Assistant. Ask me about PhD/Master's AI research & publications, Webhead Academy training cohorts, or enterprise software solutions.",
};

const WebheadChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const historyForApi = nextMessages.filter((m) => m.id !== "welcome");
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: historyForApi }),
      });

      const data = await res.json().catch(() => ({}));
      const botText =
        data?.reply ||
        "I couldn't connect right now. Please click 'Book Consultation' or 'WhatsApp' below to speak with our team directly.";

      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}`, sender: "bot", text: botText },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: "Live AI replies work on the deployed site (or with Vercel dev). You can also click 'Book Consultation' or 'WhatsApp' below anytime!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  };

  const handleBookConsultation = () => {
    setIsOpen(false);
    setTimeout(() => {
      window.dispatchEvent(new Event("open-consultation"));
    }, 100);
  };

  const lastUserTopic =
    [...messages].reverse().find((m) => m.sender === "user")?.text ||
    "Webhead Technologies services";

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Webhead Technologies, I was chatting with your AI assistant about: ${lastUserTopic}`
  )}`;

  return (
    <div className="fixed bottom-5 left-5 z-[140] flex flex-col items-start">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mb-3 flex h-[500px] max-h-[78vh] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border-2 border-slate-300 bg-white shadow-[0_22px_60px_rgba(15,23,42,0.22)]"
            role="dialog"
            aria-label="Webhead AI Assistant"
          >
            {/* Tri-Color Brand Bar */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full shrink-0 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
            />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-[#F4FAFF] to-[#FFF7F2] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0369A1] to-[#0284C7] text-base text-white shadow-sm">
                  <FaRobot />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Webhead AI Assistant
                  </h3>
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Research • Training • Enterprise
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Restart conversation"
                  aria-label="Restart conversation"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:border-[#0369A1] hover:text-[#0369A1]"
                >
                  <FaRedoAlt />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm text-slate-600 transition hover:border-[#F26522] hover:text-[#F26522]"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8FAFC] px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-2xs ${
                        isUser
                          ? "rounded-br-sm bg-gradient-to-r from-[#0369A1] to-[#0284C7] text-white"
                          : "rounded-bl-sm border border-slate-200 bg-white text-slate-800"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {/* Starter Quick Chips (shown before user sends first message) */}
              {messages.length === 1 && !isLoading && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="rounded-full border border-sky-200 bg-[#DFF2FF]/70 px-3 py-1.5 text-[11px] font-semibold text-[#0369A1] transition hover:border-[#F26522] hover:bg-orange-50 hover:text-[#F26522]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 shadow-2xs">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#0369A1] [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#F26522] [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#C81E2B]" />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Quick Handoff Bar (Consultation + WhatsApp) */}
            <div className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-2">
              <button
                type="button"
                onClick={handleBookConsultation}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F26522] to-[#EA580C] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:opacity-95"
              >
                <FaCalendarCheck className="text-xs" />
                <span>Book Consultation</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-600 hover:text-white"
              >
                <FaWhatsapp className="text-sm" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about research, training, or AI..."
                maxLength={500}
                disabled={isLoading}
                className="flex-1 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2 text-xs text-slate-900 outline-none transition focus:border-[#0369A1] focus:bg-white sm:text-[13px]"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0369A1] text-xs text-white transition hover:bg-[#F26522] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FaPaperPlane />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI Assistant" : "Open Webhead AI Assistant"}
        className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0369A1] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(3,105,161,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#F26522] hover:via-[#EA580C] hover:to-[#C81E2B] hover:shadow-[0_14px_32px_rgba(242,101,34,0.42)]"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
          {isOpen ? (
            <FaTimes className="text-sm" />
          ) : (
            <FaRobot className="text-sm" />
          )}
          {!isOpen && (
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0369A1] bg-emerald-400" />
          )}
        </span>
        <span className="hidden sm:inline">
          {isOpen ? "Close Assistant" : "Ask Webhead AI"}
        </span>
      </button>
    </div>
  );
};

export default WebheadChatbot;
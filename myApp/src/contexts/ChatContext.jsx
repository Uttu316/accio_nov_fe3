import { createContext, useRef, useState } from "react";
import { GoogleGenAI } from "@google/genai";

const API_key = import.meta.env.VITE_AI_API_KEY;

const ai = new GoogleGenAI({ apiKey: API_key });

export const ChatContext = createContext();

const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("");

  const ref = useRef();

  const onSend = () => {
    let text = input.trim();
    if (!text) return;

    const newMessage = {
      id: parseInt(Math.random() * 1000000),
      text,
      user: "Me",
      timestamp: Date.now(),
      isBot: false,
    };
    setMessages((curr) => [...curr, newMessage]); // asynchronus
    sendAI(text);

    setTimeout(() => {
      ref.current.scrollTop = ref.current.scrollHeight;
    }, 100);

    setInput("");
  };

  const addAIMessage = (text) => {
    const newMessage = {
      id: parseInt(Math.random() * 1000000),
      text,
      user: "Support",
      timestamp: Date.now(),
      isBot: true,
    };
    setMessages((curr) => [...curr, newMessage]); // asynchronus
    setTimeout(() => {
      ref.current.scrollTop = ref.current.scrollHeight;
    }, 100);
  };

  const sendAI = async (text) => {
    setStatus("loading");
    try {
      const res = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: text,
      });

      addAIMessage(res.text);

      setStatus("");
    } catch {
      setStatus("error");
    }
  };
  return (
    <ChatContext value={{ onSend, ref, input, setInput, messages, status }}>
      {children}
    </ChatContext>
  );
};

export default ChatProvider;

import React, { createContext, useContext, useRef, useState } from "react";
import RejectionDialog from "./RejectionDialog.jsx";

const TextPromptContext = createContext(null);

export const useTextPrompt = () => useContext(TextPromptContext);

export function TextPromptProvider({ children }) {
  const [question, setQuestion] = useState(null);
  const resolver = useRef(null);

  const ask = (message) => new Promise((resolve) => {
    if (resolver.current) return resolve(null);
    resolver.current = resolve;
    setQuestion(message);
  });

  const finish = (value) => {
    const resolve = resolver.current;
    resolver.current = null;
    setQuestion(null);
    resolve?.(value);
  };

  return (
    <TextPromptContext.Provider value={ask}>
      {children}
      {question !== null && (
        <RejectionDialog description={question} onClose={() => finish(null)} onReject={finish} />
      )}
    </TextPromptContext.Provider>
  );
}

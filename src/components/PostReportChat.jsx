import React, { useState } from 'react';
import OpenAI from "openai";
import { APP_CONFIG } from "../config";

const openai = new OpenAI({
  apiKey: APP_CONFIG.OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

const PostReportChat = ({ originalReport, userAnswers }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    const currentMessages = [...messages, userMessage];
    setInput('');
    setIsTyping(true);

    try {
      const context = `
        You are a Retirement Coach. You already provided this roadmap:
        ${JSON.stringify(originalReport, null, 2)}
        
        Based on these original answers:
        ${JSON.stringify(userAnswers, null, 2)}

        The user is now asking for more details or refinements. 
        Keep your advice actionable, empathetic, and professional.
      `;

      const response = await openai.chat.completions.create({
        model: APP_CONFIG.MODEL_ID,
        messages: [
          { role: "system", content: context },
          ...currentMessages.map(m => ({ role: m.role, content: m.content }))
        ]
      });

      const aiMessage = { role: 'assistant', content: response.choices[0].message.content };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
        console.error("Chat error:", error);
        setMessages(prev => [...prev, { role: 'assistant', content: "I encountered an error with the OpenAI service." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="mt-12 pt-12 border-t border-slate-200 print:hidden">
      <h3 className="text-2xl font-bold text-navy mb-6 text-center">Refine Your Roadmap</h3>
      <p className="text-slate-500 text-center mb-8">Have questions about your result? Ask your AI Counselor for more details or adjustments.</p>
      
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[500px]">
        <div className="flex-grow p-6 overflow-y-auto space-y-4 bg-slate-50">
          {messages.length === 0 && (
            <div className="text-center text-slate-400 mt-20">
              Try asking: "How do I start with Path 1?" or "Can you adjust the fitness goal for someone with knee pain?"
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl ${
                m.role === 'user' ? 'bg-navy text-white rounded-tr-none' : 'bg-white text-navy border border-slate-100 rounded-tl-none shadow-sm'
              }`}>
                {m.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white text-navy border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm animate-pulse">
                Typing...
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
          <input
            type="text"
            placeholder="Type your question..."
            className="flex-grow border-none bg-slate-100 focus:ring-0 rounded-xl px-4 text-lg"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={isTyping}
            className="m3-button-filled px-6"
          >
            Ask
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostReportChat;

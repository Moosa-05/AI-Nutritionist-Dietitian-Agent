import { FormEvent, useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ChatMessage, UserProfile } from '../types';
import { sendChatMessage } from '../api/client';
import { downloadTextTranscript, downloadPDF } from '../utils/exportUtils';
import Logo from '../components/Logo';

interface Props {
  profile: UserProfile;
  messages: ChatMessage[];
  setMessages: (messages: ChatMessage[]) => void;
}

const SUGGESTED_PROMPTS = [
  "Create a diabetes meal plan",
  "Suggest a vegetarian protein-rich diet",
  "Foods to avoid with hypertension",
  "Create a weight-loss plan",
  "Healthy meal ideas"
];

export default function Chat({ profile, messages, setMessages }: Props) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    
    const next: ChatMessage[] = [...messages, { role: 'user', text: text.trim() }];
    setMessages(next);
    setInput('');
    setLoading(true);
    
    try {
      const response = await sendChatMessage(text.trim(), profile);
      setMessages([...next, ...response]);
    } catch (error) {
      setMessages([...next, { role: 'assistant', text: 'Unable to reach the nutrition AI. Please try again later.' }]);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <section className="chat-container">
      <div className="chat-header">
        <div>
          <h2 className="section-title">AI Nutrition Assistant</h2>
          <p className="paragraph-muted">Ask for meal plans, food recommendations, and healthy eating guidance.</p>
        </div>
        {messages.length > 0 && (
          <button 
            className="button button--secondary" 
            onClick={() => downloadTextTranscript(messages, profile)}
          >
            Download Transcript
          </button>
        )}
      </div>

      <div className="chat-window">
        {messages.length === 0 ? (
          <div className="chat-empty-state">
            <Logo className="brand__logo empty-state-logo" />
            <h3 className="empty-state-title">How can I help with your nutrition today?</h3>
            <div className="suggested-prompts">
              {SUGGESTED_PROMPTS.map((prompt, i) => (
                <button 
                  key={i} 
                  className="prompt-chip" 
                  onClick={() => handleSend(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="chat-messages">
            {messages.map((message, index) => {
              const isUser = message.role === 'user';
              const msgId = `msg-${index}`;
              return (
                <div key={index} className={`message-wrapper ${isUser ? 'wrapper-user' : 'wrapper-agent'}`}>
                  {!isUser && <Logo className="brand__logo agent-avatar" />}
                  <div className={`message-bubble ${isUser ? 'bubble-user' : 'bubble-agent'}`} id={msgId}>
                    {isUser ? (
                      message.text
                    ) : (
                      <div className="markdown-body">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {message.text}
                        </ReactMarkdown>
                        <button 
                          className="button-pdf-export" 
                          onClick={() => downloadPDF(msgId)}
                          title="Download Response as PDF"
                          data-html2canvas-ignore="true"
                        >
                          📄 Export PDF
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            
            {loading && (
              <div className="message-wrapper wrapper-agent">
                 <Logo className="brand__logo agent-avatar" />
                 <div className="message-bubble bubble-agent typing-indicator">
                    <span></span><span></span><span></span>
                 </div>
              </div>
            )}
            <div ref={endOfMessagesRef} />
          </div>
        )}
      </div>

      <form onSubmit={onSubmit} className="chat-input-form">
        <input
          className="input chat-input"
          value={input}
          placeholder="Ask the AI Nutrition Assistant..."
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button className="button chat-send-btn" type="submit" disabled={loading || !input.trim()}>
          {loading ? '...' : 'Send'}
        </button>
      </form>
    </section>
  );
}

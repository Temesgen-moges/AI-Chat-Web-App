import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8000/chat';

// ============ STYLES (Inline CSS) ============
const styles = {
  // Main container
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    background: 'linear-gradient(135deg, #111827 0%, #1f2937 50%, #111827 100%)',
  },
  
  // Header
  header: {
    background: 'rgba(31, 41, 55, 0.8)',
    backdropFilter: 'blur(8px)',
    borderBottom: '1px solid #374151',
    padding: '1rem',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  },
  headerContent: {
    maxWidth: '56rem',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoArea: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  avatar: {
    width: '2.5rem',
    height: '2.5rem',
    background: 'linear-gradient(135deg, #3b82f6, #9333ea)',
    borderRadius: '9999px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: '1.25rem',
  },
  title: {
    color: 'white',
    fontWeight: '600',
    fontSize: '1.125rem',
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: '0.75rem',
  },
  clearButton: {
    padding: '0.375rem 0.75rem',
    fontSize: '0.875rem',
    background: '#374151',
    color: 'white',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  
  // Messages Area
  messagesArea: {
    flex: 1,
    overflowY: 'auto',
    padding: '1rem',
  },
  messagesContainer: {
    maxWidth: '56rem',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  
  // Message Bubbles
  userMessage: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  assistantMessage: {
    display: 'flex',
    justifyContent: 'flex-start',
  },
  userBubble: {
    maxWidth: '80%',
    background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
    color: 'white',
    padding: '1rem',
    borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  assistantBubble: {
    maxWidth: '80%',
    background: '#374151',
    color: '#f3f4f6',
    padding: '1rem',
    borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  errorBubble: {
    maxWidth: '80%',
    background: 'rgba(239, 68, 68, 0.2)',
    border: '1px solid rgba(239, 68, 68, 0.5)',
    color: '#fca5a5',
    padding: '1rem',
    borderRadius: '1rem',
  },
  timestamp: {
    fontSize: '0.7rem',
    marginTop: '0.5rem',
    opacity: 0.7,
  },
  userTimestamp: {
    fontSize: '0.7rem',
    marginTop: '0.5rem',
    color: '#bfdbfe',
    opacity: 0.7,
  },
  
  // Welcome Screen
  welcomeScreen: {
    textAlign: 'center',
    padding: '4rem',
    color: 'white',
  },
  welcomeEmoji: {
    fontSize: '4.5rem',
    marginBottom: '1.5rem',
    animation: 'bounce 1.4s ease-in-out infinite',
  },
  welcomeTitle: {
    fontSize: '1.875rem',
    fontWeight: 'bold',
    marginBottom: '0.75rem',
  },
  welcomeText: {
    color: '#9ca3af',
    fontSize: '1.125rem',
    marginBottom: '2rem',
  },
  exampleGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '0.75rem',
    maxWidth: '42rem',
    margin: '0 auto',
  },
  exampleButton: {
    textAlign: 'left',
    padding: '0.75rem',
    background: 'rgba(55, 65, 81, 0.5)',
    border: 'none',
    borderRadius: '0.75rem',
    color: '#d1d5db',
    fontSize: '0.875rem',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  exampleButtonHover: {
    background: '#374151',
  },
  tipText: {
    marginTop: '2rem',
    color: '#6b7280',
    fontSize: '0.875rem',
  },
  
  // Typing Indicator
  typingIndicator: {
    display: 'flex',
    justifyContent: 'flex-start',
  },
  typingBubble: {
    background: '#374151',
    padding: '1rem',
    borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  dots: {
    display: 'flex',
    gap: '0.375rem',
  },
  dot: {
    width: '0.625rem',
    height: '0.625rem',
    background: '#9ca3af',
    borderRadius: '50%',
    animation: 'bounce 1.4s ease-in-out infinite',
  },
  
  // Input Area
  inputArea: {
    borderTop: '1px solid #374151',
    background: 'rgba(31, 41, 55, 0.8)',
    backdropFilter: 'blur(8px)',
    padding: '1rem',
  },
  inputContainer: {
    maxWidth: '56rem',
    margin: '0 auto',
  },
  inputWrapper: {
    display: 'flex',
    gap: '0.75rem',
  },
  input: {
    flex: 1,
    background: '#374151',
    color: 'white',
    padding: '0.75rem 1.25rem',
    border: 'none',
    borderRadius: '0.75rem',
    fontSize: '1rem',
    outline: 'none',
  },
  inputFocus: {
    ring: '2px solid #3b82f6',
  },
  sendButton: {
    padding: '0.75rem 1.5rem',
    background: 'linear-gradient(135deg, #3b82f6, #9333ea)',
    color: 'white',
    border: 'none',
    borderRadius: '0.75rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  sendButtonDisabled: {
    background: '#4b5563',
    cursor: 'not-allowed',
    opacity: 0.5,
  },
  buttonContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  spinner: {
    width: '1rem',
    height: '1rem',
    border: '2px solid white',
    borderTopColor: 'transparent',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  footerText: {
    fontSize: '0.75rem',
    color: '#6b7280',
    marginTop: '0.75rem',
    textAlign: 'center',
  },
};

// Add CSS animations to the document
const animationStyles = `
  @keyframes bounce {
    0%, 60%, 100% { transform: translateY(0); }
    30% { transform: translateY(-10px); }
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .example-btn:hover {
    background: #374151 !important;
  }
  
  .send-btn:hover:not(:disabled) {
    transform: scale(1.05);
  }
  
  input:focus {
    outline: none;
    box-shadow: 0 0 0 2px #3b82f6;
  }
`;

// Inject animations into document head
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = animationStyles;
  document.head.appendChild(styleSheet);
}

// ============ APP COMPONENT ============
function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input on page load
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Send message to backend
  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString()
    };
    
    setMessages(prev => [...prev, userMessage]);
    const userInput = input;
    setInput('');
    setIsLoading(true);

    try {
      // Call backend API
      const response = await axios.post(API_URL, {
        message: userInput
      });

      // Add AI response
      const aiMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response.data.response,
        timestamp: new Date().toLocaleTimeString()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      
    } catch (error) {
      console.error('Error:', error);
      
      // Add error message
      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: '❌ Error: Cannot connect to backend. Make sure the backend is running on port 8000.',
        timestamp: new Date().toLocaleTimeString(),
        isError: true
      };
      
      setMessages(prev => [...prev, errorMessage]);
      
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Clear chat history
  const clearChat = () => {
    setMessages([]);
  };

  // Example questions
  const exampleQuestions = [
    "What is Python?",
    "How do I start learning AI?",
    "Explain machine learning",
    "What is React?"
  ];

  return (
    <div style={styles.container}>
      
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logoArea}>
            <div style={styles.avatar}>
              <span style={styles.avatarText}>🤖</span>
            </div>
            <div>
              <h1 style={styles.title}>AI Chat Assistant</h1>
              <p style={styles.subtitle}>Powered by OpenAI GPT-3.5</p>
            </div>
          </div>
          
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              style={styles.clearButton}
              onMouseEnter={(e) => e.target.style.background = '#4b5563'}
              onMouseLeave={(e) => e.target.style.background = '#374151'}
            >
              Clear Chat
            </button>
          )}
        </div>
      </header>

      {/* Messages Area */}
      <div style={styles.messagesArea}>
        <div style={styles.messagesContainer}>
          
          {/* Welcome Screen */}
          {messages.length === 0 && (
            <div style={styles.welcomeScreen}>
              <div style={styles.welcomeEmoji}>💬</div>
              <h2 style={styles.welcomeTitle}>Welcome to AI Chat!</h2>
              <p style={styles.welcomeText}>Ask me anything - I'm here to help 24/7</p>
              
              <div style={styles.exampleGrid}>
                {exampleQuestions.map((question, idx) => (
                  <button
                    key={idx}
                    className="example-btn"
                    style={styles.exampleButton}
                    onClick={() => {
                      setInput(question);
                      setTimeout(() => sendMessage(), 100);
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#374151'}
                    onMouseLeave={(e) => e.target.style.background = 'rgba(55, 65, 81, 0.5)'}
                  >
                    💡 {question}
                  </button>
                ))}
              </div>
              
              <div style={styles.tipText}>
                <p>✨ Type a message and press Enter to start ✨</p>
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((message) => (
            <div
              key={message.id}
              style={message.role === 'user' ? styles.userMessage : styles.assistantMessage}
            >
              <div
                style={
                  message.role === 'user'
                    ? styles.userBubble
                    : message.isError
                    ? styles.errorBubble
                    : styles.assistantBubble
                }
              >
                <div style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>
                  {message.content}
                </div>
                <div style={message.role === 'user' ? styles.userTimestamp : styles.timestamp}>
                  {message.timestamp}
                </div>
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isLoading && (
            <div style={styles.typingIndicator}>
              <div style={styles.typingBubble}>
                <div style={styles.dots}>
                  <div style={{...styles.dot, animationDelay: '0s'}}></div>
                  <div style={{...styles.dot, animationDelay: '0.2s'}}></div>
                  <div style={{...styles.dot, animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div style={styles.inputArea}>
        <div style={styles.inputContainer}>
          <div style={styles.inputWrapper}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message... (Press Enter to send)"
              style={styles.input}
              disabled={isLoading}
              onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #3b82f6'}
              onBlur={(e) => e.target.style.boxShadow = 'none'}
            />
            
            <button
              className="send-btn"
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              style={{
                ...styles.sendButton,
                ...(isLoading || !input.trim() ? styles.sendButtonDisabled : {})
              }}
            >
              {isLoading ? (
                <div style={styles.buttonContent}>
                  <div style={styles.spinner}></div>
                  <span>Sending...</span>
                </div>
              ) : (
                <span>Send ✨</span>
              )}
            </button>
          </div>
          
          <div style={styles.footerText}>
            ⚡ AI may make mistakes. Always verify important information.
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default App;
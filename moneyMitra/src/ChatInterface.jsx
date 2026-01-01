import React, { useState, useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';

const ChatInterface = ({ userDetails }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Mock Backend Integration - Simulate Gemini API
  const fetchGeminiResponse = async (userMessage, userContext) => {
    return new Promise((resolve) => {
      // Simulate 2-second network delay
      setTimeout(() => {
        const { occupation, ageGroup, primaryGoal } = userContext;
        
        // Generate contextual response based on user profile
        let contextualAdvice = '';
        
        if (primaryGoal === 'save') {
          contextualAdvice = `As a ${occupation} in the ${ageGroup} age group, you should focus on building a solid savings foundation. Start with an emergency fund covering 3-6 months of expenses, then explore high-yield savings accounts or low-risk investment options.`;
        } else if (primaryGoal === 'debt') {
          contextualAdvice = `As a ${occupation}, debt management should be your priority. Consider the debt avalanche method (paying high-interest debt first) or debt snowball method (starting with smallest balances). Your ${ageGroup} age group typically benefits from aggressive debt payoff strategies.`;
        } else if (primaryGoal === 'learn') {
          contextualAdvice = `As a ${occupation} looking to learn financial basics, start with budgeting fundamentals. The 50/30/20 rule works well for your ${ageGroup} age group: 50% needs, 30% wants, 20% savings and debt repayment.`;
        }
        
        // Add message-specific context if available
        const response = `${contextualAdvice} Regarding your question about "${userMessage}" - this is a personalized response based on your profile. (This is a placeholder for Gemini API integration)`;
        
        resolve(response);
      }, 2000); // 2-second delay to simulate network request
    });
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Get user profile display text
  const getProfileText = () => {
    const occupation = userDetails?.occupation || '';
    const goal = userDetails?.primaryGoal === 'save' ? 'Save Money' :
                 userDetails?.primaryGoal === 'debt' ? 'Manage Debt' :
                 userDetails?.primaryGoal === 'learn' ? 'Learn Basics' : '';
    return `${occupation}${goal ? ` • ${goal}` : ''}`;
  };

  // Generate context-aware suggested questions
  const getSuggestedQuestions = () => {
    const { occupation, ageGroup, primaryGoal } = userDetails || {};
    
    const suggestions = [];
    
    // Based on occupation
    if (occupation === 'Student') {
      suggestions.push(
        'How do I save pocket money effectively?',
        'What are the best student banking options?',
        'How can I build credit history as a student?'
      );
    } else if (occupation === 'Early-career Professional') {
      suggestions.push(
        'How much should I save from my first salary?',
        'What is an emergency fund and why do I need one?',
        'Should I invest in stocks or mutual funds?'
      );
    } else if (occupation === 'Informal Worker') {
      suggestions.push(
        'How can I save with irregular income?',
        'What are the best low-cost savings schemes?',
        'How do I plan finances without fixed income?'
      );
    } else if (occupation === 'Homemaker') {
      suggestions.push(
        'How can I manage household budget effectively?',
        'What are safe investment options for homemakers?',
        'How do I save for family emergencies?'
      );
    } else if (occupation === 'Retired') {
      suggestions.push(
        'How should I manage my retirement savings?',
        'What are low-risk investment options?',
        'How can I create passive income streams?'
      );
    }

    // Add goal-specific suggestions
    if (primaryGoal === 'save') {
      suggestions.push('What are the best savings strategies for beginners?');
    } else if (primaryGoal === 'debt') {
      suggestions.push('How do I create a debt repayment plan?');
    } else if (primaryGoal === 'learn') {
      suggestions.push('What are the financial basics I should know?');
    }

    return suggestions.slice(0, 3); // Return only first 3 suggestions
  };

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    
    // Show typing indicator immediately
    setIsTyping(true);
    
    try {
      // Use mock backend integration
      const botResponseText = await fetchGeminiResponse(message, userDetails);
      
      const botResponse = {
        id: Date.now() + 1,
        text: botResponseText,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      // Fallback response in case of error
      const errorResponse = {
        id: Date.now() + 1,
        text: "I apologize, but I'm having trouble processing your request right now. Please try again later.",
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const handleSuggestedQuestion = (question) => {
    handleSendMessage(question);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-10 px-4 py-3">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">M</span>
            </div>
            <h1 className="text-xl font-bold text-gray-800">MoneyMitra</h1>
          </div>
          
          <div className="bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            <span className="text-sm text-teal-700 font-medium">
              Profile: {getProfileText()}
            </span>
          </div>
        </div>
      </header>

      {/* Message Area */}
      <main className="flex-1 mt-16 mb-32 overflow-hidden message-area-bg">
        <div className="h-full overflow-y-auto px-4 py-6 chat-scroll">
          <div className="max-w-4xl mx-auto space-y-4">
            
            {/* Welcome Message */}
            {messages.length === 0 && (
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">🤖</span>
                  </div>
                  <span className="font-medium text-gray-700">MoneyMitra Assistant</span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Hello! I'm your personalized financial companion. Based on your profile as a <strong>{userDetails?.occupation}</strong> in the <strong>{userDetails?.ageGroup}</strong> age group, I'm here to help you {userDetails?.primaryGoal === 'save' ? 'save money' : userDetails?.primaryGoal === 'debt' ? 'manage debt' : 'learn financial basics'}. 
                </p>
                <p className="text-gray-600 mt-2">
                  Feel free to ask me anything about personal finance, or choose from the suggested questions below! 💰
                </p>
              </div>
            )}

            {/* Chat Messages */}
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                text={message.text}
                sender={message.sender}
                timestamp={message.timestamp}
              />
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start mb-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center shadow-sm">
                      <span className="text-white text-xs font-bold">M</span>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <div className="mb-1 ml-1">
                      <span className="text-xs font-medium text-gray-500">MoneyMitra</span>
                    </div>
                    <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-md shadow-sm border border-gray-200">
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </main>

      {/* Input Area */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto">
          
          {/* Suggested Questions - Only show when chat is empty */}
          {messages.length === 0 && (
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-600 mb-3">💡 Suggested questions for you:</p>
              <div className="flex flex-wrap gap-2">
                {getSuggestedQuestions().map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestedQuestion(question)}
                    className="text-sm bg-teal-50 text-teal-700 px-3 py-2 rounded-full border border-teal-200 hover:bg-teal-100 transition-colors duration-200 text-left"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="flex items-end space-x-3 mb-3">
            <div className="flex-1">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about savings, budget, or debt..."
                className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all duration-200 text-gray-700 placeholder-gray-400 resize-none"
                disabled={isTyping}
              />
            </div>
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                inputValue.trim() && !isTyping
                  ? 'bg-gradient-to-r from-teal-400 to-cyan-500 text-white hover:shadow-lg hover:scale-105 active:scale-95'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {/* Paper plane icon */}
              <svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" 
                />
              </svg>
            </button>
          </form>

          {/* Disclaimer */}
          <div className="text-center">
            <p className="text-xs text-gray-400 leading-relaxed">
              MoneyMitra is an educational tool. We do not provide professional financial or legal advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ChatInterface;
import React, { useEffect, useState } from 'react';

const MessageBubble = ({ text, sender, timestamp }) => {
  const [isVisible, setIsVisible] = useState(false);

  // Trigger animation when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return '';
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const isUser = sender === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`transform transition-all duration-500 ease-out ${
          isVisible 
            ? 'translate-y-0 opacity-100' 
            : 'translate-y-4 opacity-0'
        }`}
      >
        <div className={`flex items-start ${isUser ? 'flex-row-reverse' : 'flex-row'} max-w-xs sm:max-w-sm lg:max-w-md`}>
          
          {/* Bot Avatar - Only for bot messages */}
          {!isUser && (
            <div className="flex-shrink-0 mr-3">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center shadow-sm">
                <span className="text-white text-xs font-bold">M</span>
              </div>
            </div>
          )}

          {/* Message Content */}
          <div className="flex flex-col">
            
            {/* Bot Name Label - Only for bot messages */}
            {!isUser && (
              <div className="mb-1 ml-1">
                <span className="text-xs font-medium text-gray-500">MoneyMitra</span>
              </div>
            )}

            {/* Message Bubble */}
            <div
              className={`px-4 py-3 font-sans text-sm leading-relaxed shadow-sm ${
                isUser
                  ? // User bubble: deep blue, white text, sharp bottom-right corner
                    'bg-blue-600 text-white rounded-2xl rounded-br-md'
                  : // Bot bubble: white background, dark gray text, sharp top-left corner
                    'bg-white text-gray-800 border border-gray-200 rounded-2xl rounded-tl-md'
              }`}
            >
              <p className="break-words">{text}</p>
              
              {/* Timestamp */}
              <div className={`text-xs mt-2 ${
                isUser ? 'text-blue-100' : 'text-gray-400'
              }`}>
                {formatTimestamp(timestamp)}
              </div>
            </div>
          </div>

          {/* User Avatar Space - Invisible but maintains alignment */}
          {isUser && (
            <div className="flex-shrink-0 ml-3 w-8 h-8" />
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
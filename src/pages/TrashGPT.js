import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Trash2 } from 'lucide-react';

const TrashGPT = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hey there, eco-warrior! 🌱 I'm TrashGPT, your sassy sustainability sidekick. Ask me anything about packaging, recycling, or eco-friendly choices. I promise to roast you if you're being wasteful! 😏",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('paper') && lowerMessage.includes('bin')) {
      return "Paper bin? Really? 📄 That's like asking if water is wet! YES, clean paper goes in the paper bin. But if it's greasy pizza boxes, those go to compost. Don't be that person who contaminates the whole batch! 🍕";
    }
    
    if (lowerMessage.includes('shampoo') && lowerMessage.includes('packaging')) {
      return "Ah, shampoo bottles! 🧴 For eco-packaging, go with refillable aluminum bottles or solid shampoo bars in compostable cardboard. Plastic bottles? *sigh* At least make sure they're recyclable #1 or #2 plastic. Your hair AND the planet will thank you! ✨";
    }
    
    if (lowerMessage.includes('plastic') && lowerMessage.includes('recycle')) {
      return "Plastic recycling - the eternal question! 🔄 Check those little numbers on the bottom: 1, 2, and 5 are usually good to go. 3, 4, 6, 7? Meh, depends on your local facility. Pro tip: When in doubt, reduce and reuse first! 🌍";
    }
    
    if (lowerMessage.includes('bubble wrap')) {
      return "Bubble wrap? Seriously? 😤 That stuff is like the villain of packaging! Switch to biodegradable air pillows or recycled paper padding. Your products will be just as safe, and Mother Earth won't give you the stink eye! 🌱";
    }
    
    if (lowerMessage.includes('cardboard')) {
      return "Cardboard is the MVP of packaging! 📦 It's recyclable, biodegradable, and doesn't make penguins cry. Just remove the tape and flatten those boxes. Gold star for you! ⭐";
    }
    
    if (lowerMessage.includes('styrofoam') || lowerMessage.includes('polystyrene')) {
      return "STYROFOAM?! 😱 Oh honey, no. Just... no. That stuff is basically environmental kryptonite. Use mushroom packaging, cornstarch peanuts, or literally ANYTHING else. I'm not angry, just disappointed. 💔";
    }
    
    // Default responses for various scenarios
    const responses = [
      "Hmm, that's a tricky one! 🤔 But here's the thing - when in doubt, always choose the option that makes you feel like Captain Planet! 🌍",
      "Great question! 💡 Remember: Reduce, Reuse, Recycle - in that order! Don't just jump to recycling like it's a magic solution.",
      "You know what? I like your curiosity! 🧠 Keep asking these questions and you'll be an eco-expert in no time!",
      "Ooh, getting into the nitty-gritty! 🔍 The key is thinking about the entire lifecycle - from production to disposal.",
      "That's the spirit! 🎉 Every small choice adds up to make a big difference. You're already ahead of 90% of people!"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: getBotResponse(inputMessage),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">💬 TrashGPT</h1>
        <p className="text-gray-600">Your sassy AI assistant for all things sustainable packaging</p>
      </div>

      <div className="card h-96 flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.type === 'user' ? 'bg-green-500' : 'bg-gray-500'
                }`}>
                  {message.type === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div className={`px-4 py-2 rounded-lg ${
                  message.type === 'user' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-2">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="px-4 py-2 rounded-lg bg-gray-100">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="border-t p-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask me about packaging, recycling, or sustainability..."
              className="flex-1 input"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={isTyping || !inputMessage.trim()}
              className="btn btn-primary"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => setInputMessage("Can this go in the paper bin?")}
          className="p-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
        >
          <Trash2 className="w-5 h-5 text-blue-600 mb-2" />
          <p className="text-sm font-medium text-blue-800">Paper bin question</p>
          <p className="text-xs text-blue-600">Quick disposal help</p>
        </button>
        
        <button
          onClick={() => setInputMessage("What's the best eco-packaging for shampoo bottles?")}
          className="p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
        >
          <Bot className="w-5 h-5 text-green-600 mb-2" />
          <p className="text-sm font-medium text-green-800">Packaging advice</p>
          <p className="text-xs text-green-600">Get recommendations</p>
        </button>
        
        <button
          onClick={() => setInputMessage("How do I recycle plastic properly?")}
          className="p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
        >
          <User className="w-5 h-5 text-purple-600 mb-2" />
          <p className="text-sm font-medium text-purple-800">Recycling tips</p>
          <p className="text-xs text-purple-600">Learn best practices</p>
        </button>
      </div>
    </div>
  );
};

export default TrashGPT;
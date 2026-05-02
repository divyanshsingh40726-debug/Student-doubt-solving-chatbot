import React, { useState } from 'react';

// Main Application Component
export default function AITutor() {
  // --- State Management ---
  // 1. activeCategory holds the currently selected section.
  const [activeCategory, setActiveCategory] = useState('general');
  
  // 2. chatHistory maintains independent arrays for each category to ensure strict separation.
  const [chatHistory, setChatHistory] = useState({
    general: [
      { id: 1, role: 'assistant', text: 'Hello! I am your General Tutor. Ask me anything.' }
    ],
    math: [
      { id: 2, role: 'assistant', text: 'Hello! I am your Math Tutor. Send me an equation.' }
    ],
    science: [
      { id: 3, role: 'assistant', text: 'Hello! I am your Science Tutor. Let\'s explore the universe.' }
    ]
  });
  
  const [inputText, setInputText] = useState('');

  // Categories configuration for the Sidebar
  const categories = [
    { id: 'general', label: 'General', icon: '🌍' },
    { id: 'math', label: 'Math', icon: '📐' },
    { id: 'science', label: 'Science', icon: '🔬' }
  ];

  // --- Handlers ---
  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    
    const newMessage = {
      id: Date.now(),
      role: 'user',
      text: inputText
    };

    // Update ONLY the history of the active category
    setChatHistory(prev => ({
      ...prev,
      [activeCategory]: [...prev[activeCategory], newMessage]
    }));
    
    setInputText('');

    // NOTE: This is where you would hook up your API call to your backend.
    // Ensure you pass `activeCategory` to the backend when requesting a response!
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 font-sans">
      {/* --- Sidebar Component --- */}
      <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
            AI Tutor
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30 shadow-lg shadow-purple-500/10'
                  : 'text-gray-400 hover:bg-gray-700 hover:text-gray-200 border border-transparent'
              }`}
            >
              <span className="text-lg">{cat.icon}</span>
              <span className="font-medium">{cat.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* --- Chat Display Component --- */}
      <main className="flex-1 flex flex-col relative">
        <header className="px-6 py-4 border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
          <h2 className="text-lg font-semibold capitalize flex items-center gap-2 text-gray-100">
            {categories.find(c => c.id === activeCategory)?.icon}
            {activeCategory} Tutor
          </h2>
        </header>

        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {chatHistory[activeCategory].length === 0 ? (
            <div className="text-center text-gray-500 mt-10">No messages yet. Start chatting!</div>
          ) : (
            chatHistory[activeCategory].map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-2xl px-5 py-3 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-purple-600 text-white rounded-br-none'
                    : 'bg-gray-800 text-gray-200 border border-gray-700 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))
          )}
        </div>

        {/* --- Input Area --- */}
        <div className="p-4 bg-gray-900 border-t border-gray-800">
          <div className="max-w-4xl mx-auto flex gap-3">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={`Ask your ${activeCategory} tutor anything...`}
              className="flex-1 bg-gray-800 text-gray-100 px-5 py-3 rounded-xl border border-gray-700 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            />
            <button 
              onClick={handleSendMessage}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-medium transition-all"
            >
              Send
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}


import React, { useState } from 'react';
import Icon from '../common/Icon';

const SupportChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ user: string, text: string }[]>([]);

  const handleSend = () => {
    if (message.trim() === '') return;
    const newHistory = [...chatHistory, { user: 'me', text: message }];
    setTimeout(() => {
      setChatHistory([...newHistory, { user: 'support', text: 'Our agents are busy. We will get back to you via email.' }]);
    }, 1000);
    setMessage('');
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary-dark transition-transform hover:scale-110"
        aria-label="Open support chat"
      >
        <Icon name="chat" className="w-8 h-8" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 w-80 h-96 bg-white rounded-lg shadow-2xl flex flex-col z-50">
      <header className="bg-primary text-white p-3 flex justify-between items-center rounded-t-lg">
        <h3 className="font-semibold">Support Chat</h3>
        <button onClick={() => setIsOpen(false)} aria-label="Close support chat">
          <Icon name="close" className="w-5 h-5" />
        </button>
      </header>
      <main className="flex-grow p-3 overflow-y-auto space-y-4">
        {chatHistory.map((chat, index) => (
          <div key={index} className={`flex ${chat.user === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`rounded-lg px-3 py-2 max-w-[80%] ${chat.user === 'me' ? 'bg-primary text-white' : 'bg-light-gray text-dark-gray'}`}>
              {chat.text}
            </div>
          </div>
        ))}
      </main>
      <footer className="p-3 border-t">
        <div className="flex space-x-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-grow border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button onClick={handleSend} className="bg-primary text-white p-2 rounded-lg hover:bg-primary-dark">
            <Icon name="send" className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default SupportChatWidget;

import { useState } from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import RobotProfileImage from './assets/chat-bot-icon-virtual-smart-600nw-2478937553.webp'; // ✅ Add this
import './App.css'

function App() {
    const [chatMessages, setChatMessages] = useState([]);

    return (
        <div className="app-container">
            {chatMessages.length === 0 && (
                <h1 className="heading">
                    Welcome to AI Chatbot{' '}
                    <span>
                        <img src={RobotProfileImage} className="heading-image" />
                    </span>
                </h1>
            )}
            <ChatMessages chatMessages={chatMessages} />
            <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages} />
        </div>
    );
}

export default App
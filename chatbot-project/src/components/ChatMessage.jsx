
import RobotProfileImage from '../assets/chat-bot-icon-virtual-smart-600nw-2478937553.webp';
import UserProfileImage from '../assets/original-2db6a323a4301de39c97fdc015631214.webp';
import './ChatMessage.css'
export function ChatMessage({ message, sender }) {
    return (
        <div className={sender === 'user' ? 'chat-message-user' : 'chat-message-robot'}>
            {sender === 'robot' && (
                <img src={RobotProfileImage} className="chat-message-profile" />
            )}
            <div className="chat-message-text">{message}</div>
            {sender === 'user' && (
                <img src={UserProfileImage} className="chat-message-profile" />
            )}
        </div>
    );
}
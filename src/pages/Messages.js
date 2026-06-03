import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { messages as msgData, users } from '../data/mockData';
import { FiSend, FiSearch } from 'react-icons/fi';
import './Messages.css';

const Messages = () => {
  const { currentUser } = useAuth();
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMsg, setNewMsg] = useState('');
  const [chatMessages, setChatMessages] = useState(msgData);

  const myChats = chatMessages.filter(c => c.participants.includes(currentUser?.id));

  const getOther = (chat) => {
    const otherId = chat.participants.find(id => id !== currentUser?.id);
    return users.find(u => u.id === otherId);
  };

  const handleSend = () => {
    if (!newMsg.trim() || !selectedChat) return;
    setChatMessages(prev => prev.map(c =>
      c.id === selectedChat.id
        ? { ...c, messages: [...c.messages, { senderId: currentUser.id, text: newMsg, timestamp: new Date().toISOString(), read: false }] }
        : c
    ));
    setSelectedChat(prev => ({
      ...prev,
      messages: [...prev.messages, { senderId: currentUser.id, text: newMsg, timestamp: new Date().toISOString(), read: false }]
    }));
    setNewMsg('');
  };

  const formatTime = (ts) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="messages-page">
      <div className="messages-container">
        <div className="chat-list">
          <div className="chat-list-header">
            <h2>Messages</h2>
            <div className="chat-search">
              <FiSearch />
              <input placeholder="Search conversations..." />
            </div>
          </div>
          <div className="chat-items">
            {myChats.map(chat => {
              const other = getOther(chat);
              const lastMsg = chat.messages[chat.messages.length - 1];
              return (
                <div
                  key={chat.id}
                  className={`chat-item ${selectedChat?.id === chat.id ? 'active' : ''}`}
                  onClick={() => setSelectedChat(chatMessages.find(c => c.id === chat.id))}
                >
                  <img src={other?.avatar} alt="" className="chat-avatar" />
                  <div className="chat-item-info">
                    <div className="chat-item-top">
                      <strong>{other?.displayName}</strong>
                      <span className="chat-time">{formatTime(lastMsg.timestamp)}</span>
                    </div>
                    <p className="chat-preview">{lastMsg.text}</p>
                  </div>
                  {!lastMsg.read && lastMsg.senderId !== currentUser?.id && <span className="unread-msg-dot" />}
                </div>
              );
            })}
            {myChats.length === 0 && (
              <div className="no-chats">No conversations yet</div>
            )}
          </div>
        </div>

        <div className="chat-window">
          {selectedChat ? (
            <>
              <div className="chat-window-header">
                <img src={getOther(selectedChat)?.avatar} alt="" className="chat-header-avatar" />
                <div>
                  <strong>{getOther(selectedChat)?.displayName}</strong>
                  <span className="online-status">Online</span>
                </div>
              </div>
              <div className="chat-messages">
                {selectedChat.messages.map((msg, i) => (
                  <div key={i} className={`message ${msg.senderId === currentUser?.id ? 'sent' : 'received'}`}>
                    <div className="message-bubble">
                      <p>{msg.text}</p>
                      <span className="message-time">{formatTime(msg.timestamp)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="chat-input">
                <input
                  value={newMsg}
                  onChange={e => setNewMsg(e.target.value)}
                  placeholder="Type a message..."
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                />
                <button onClick={handleSend} disabled={!newMsg.trim()}>
                  <FiSend />
                </button>
              </div>
            </>
          ) : (
            <div className="no-chat-selected">
              <h3>Select a conversation</h3>
              <p>Choose a conversation from the left to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;

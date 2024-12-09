import React, { useEffect, useState } from 'react';

export default function SwipeableAlert({ messages, onClose, duration = 3000, type = 'error' }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (messages && messages.length > 0) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [messages, onClose, duration]);

  if (!visible || !messages || messages.length === 0) return null;

  // Define colors based on the message type
  const alertColors = {
    error: '#ff6b6b', // Red for errors
    success: '#4CAF50', // Green for success
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1050,
        padding: '15px 20px',
        backgroundColor: alertColors[type] || '#ff6b6b', // Default to red if no type is provided
        color: 'white',
        borderRadius: '5px',
        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
        maxWidth: '90%',
      }}
      className="alert-box"
    >
      <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
        {messages.map((msg, index) => (
          <li key={index} style={{ marginBottom: '5px' }}>
            {msg}
          </li>
        ))}
      </ul>
    </div>
  );
}

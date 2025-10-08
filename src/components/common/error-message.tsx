import React from 'react';

interface ErrorMessageProps {
  message: string;
  title?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  title = 'Error' 
}) => {
  return (
    <div className="error-message">
      <div className="error-message__icon">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2" />
          <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2" />
        </svg>
      </div>
      <h3 className="error-message__title">{title}</h3>
      <p className="error-message__text">{message}</p>
    </div>
  );
};
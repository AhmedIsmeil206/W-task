import React from 'react';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export const Loading: React.FC<LoadingProps> = ({ size = 'md', text }) => {
  return (
    <div className="loading">
      <div className={`loading__spinner loading__spinner--${size}`} />
      {text && <p className="loading__text">{text}</p>}
    </div>
  );
};
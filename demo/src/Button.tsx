
import React from 'react';

interface ButtonProps {
  children?: React.ReactNode;
}

export function Button({ children = 'Continue' }: ButtonProps) {
  return (
    <button
      style={{
        background: '#5145cd',
        color: 'white',
        padding: '12px 18px',
        border: 0,
        borderRadius: 8,
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 600,
      }}
    >
      {children}
    </button>
  );
}

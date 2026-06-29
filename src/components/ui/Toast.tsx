import React from 'react';
import { createRoot } from 'react-dom/client';
import { CheckCircle, XCircle } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
}

const Toast: React.FC<ToastProps> = ({ message, type }) => {
  return (
    <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-lg shadow-lg ${
      type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
    }`}>
      {type === 'success' ? (
        <CheckCircle className="text-green-600" size={20} />
      ) : (
        <XCircle className="text-red-600" size={20} />
      )}
      <p className="font-medium">{message}</p>
    </div>
  );
};

const showToast = (props: ToastProps) => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  
  const root = createRoot(container);
  root.render(<Toast {...props} />);

  setTimeout(() => {
    root.unmount();
    container.remove();
  }, 3000);
};

export const toast = {
  success: (message: string) => showToast({ message, type: 'success' }),
  error: (message: string) => showToast({ message, type: 'error' })
};
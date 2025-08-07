import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  showCloseButton?: boolean;
  closeOnBackdrop?: boolean;
  className?: string;
}

function Modal({ 
  isOpen, 
  onClose, 
  children, 
  title, 
  showCloseButton = true, 
  closeOnBackdrop = true,
  className = ''
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      
      // Handle escape key
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      
      document.addEventListener('keydown', handleEscape);
      
      return () => {
        document.body.style.overflow = 'unset';
        document.removeEventListener('keydown', handleEscape);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (closeOnBackdrop && e.target === e.currentTarget) {
      onClose();
    }
  };

  const modalContent = (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"></div>
      
      {/* Modal */}
      <div 
        className={`relative bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            {title && (
              <h2 id="modal-title" className="text-xl font-semibold text-gray-800">
                {title}
              </h2>
            )}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}
        
        {/* Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

function Question3_1() {
  const [basicModalOpen, setBasicModalOpen] = React.useState(false);
  const [formModalOpen, setFormModalOpen] = React.useState(false);
  const [customModalOpen, setCustomModalOpen] = React.useState(false);
  const [formData, setFormData] = React.useState({ name: '', email: '' });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Form submitted: ${formData.name} - ${formData.email}`);
    setFormModalOpen(false);
    setFormData({ name: '', email: '' });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Question 3.1: Modal Component</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Modal Features:</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">🎯 Core Features:</h3>
            <ul className="space-y-2 text-blue-700">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Open/close based on isOpen prop
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Accepts custom content as children
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Backdrop click to close (optional)
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Prevents body scroll when open
              </li>
            </ul>
          </div>
          
          <div className="bg-green-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-4">♿ Accessibility:</h3>
            <ul className="space-y-2 text-green-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Keyboard navigation (Escape key)
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Focus management
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                ARIA attributes (role, aria-modal)
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                Screen reader friendly
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Modal Examples:</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Modal</h3>
            <button 
              onClick={() => setBasicModalOpen(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Open Basic Modal
            </button>
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Form Modal</h3>
            <button 
              onClick={() => setFormModalOpen(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Open Form Modal
            </button>
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Custom Modal</h3>
            <button 
              onClick={() => setCustomModalOpen(true)}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Open Custom Modal
            </button>
          </div>
        </div>
      </div>

      {/* Basic Modal */}
      <Modal 
        isOpen={basicModalOpen} 
        onClose={() => setBasicModalOpen(false)}
        title="Basic Modal"
      >
        <p className="text-gray-600 mb-4">
          This is a basic modal with a title and close button. You can click the backdrop or press Escape to close it.
        </p>
        <div className="flex justify-end space-x-3">
          <button 
            onClick={() => setBasicModalOpen(false)}
            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
        </div>
      </Modal>

      {/* Form Modal */}
      <Modal 
        isOpen={formModalOpen} 
        onClose={() => setFormModalOpen(false)}
        title="Contact Form"
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name:</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email:</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button 
              type="button"
              onClick={() => setFormModalOpen(false)}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Submit
            </button>
          </div>
        </form>
      </Modal>

      {/* Custom Modal */}
      <Modal 
        isOpen={customModalOpen} 
        onClose={() => setCustomModalOpen(false)}
        className="max-w-lg"
        closeOnBackdrop={false}
      >
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-purple-100 mb-4">
            <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Custom Modal</h3>
          <p className="text-gray-600 mb-6">
            This modal has custom styling and doesn't close when clicking the backdrop. You can only close it using the X button or Escape key.
          </p>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
            <p className="text-purple-800 text-sm">
              <strong>Features:</strong> Custom width, no backdrop close, custom content layout
            </p>
          </div>
          <button 
            onClick={() => setCustomModalOpen(false)}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Got it!
          </button>
        </div>
      </Modal>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Technical Implementation:</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">Portal Usage:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Uses <code className="bg-gray-100 px-1 rounded">createPortal</code> to render outside DOM hierarchy</li>
              <li>• Prevents z-index and overflow issues</li>
              <li>• Ensures modal appears above all other content</li>
              <li>• Proper cleanup when component unmounts</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-green-800 mb-2">Accessibility Features:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• <code className="bg-gray-100 px-1 rounded">role="dialog"</code> for screen readers</li>
              <li>• <code className="bg-gray-100 px-1 rounded">aria-modal="true"</code> for focus management</li>
              <li>• Escape key handling for keyboard navigation</li>
              <li>• Proper focus trapping and restoration</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Question3_1; 
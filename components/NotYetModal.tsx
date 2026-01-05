
import React, { useState } from 'react';
import { User, NotYetReason } from '../types';

interface NotYetModalProps {
  user: User;
  onClose: () => void;
  onSubmit: (reasons: NotYetReason[]) => void;
}

const NotYetModal: React.FC<NotYetModalProps> = ({ user, onClose, onSubmit }) => {
  const [selectedReasons, setSelectedReasons] = useState<NotYetReason[]>([]);

  const toggleReason = (reason: NotYetReason) => {
    setSelectedReasons(prev => 
      prev.includes(reason) 
        ? prev.filter(r => r !== reason) 
        : [...prev, reason]
    );
  };

  const handleConfirm = () => {
    if (selectedReasons.length > 0) {
      onSubmit(selectedReasons);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Waitlist for {user.firstName}</h3>
          <p className="text-sm text-gray-500 mb-6">
            A notification from <span className="font-semibold text-gray-800">Blanca from Mate</span> will be sent. Select at least one reason to continue.
          </p>

          <div className="space-y-3">
            <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
              selectedReasons.includes('PICTURES') 
                ? 'border-orange-500 bg-orange-50' 
                : 'border-gray-100 hover:border-gray-200 bg-gray-50'
            }`}>
              <div className="flex items-center gap-3">
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedReasons.includes('PICTURES')}
                  onChange={() => toggleReason('PICTURES')}
                />
                <span className="font-semibold text-gray-800 text-sm">Change pictures</span>
              </div>
              {selectedReasons.includes('PICTURES') && (
                <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </label>

            <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
              selectedReasons.includes('ICEBREAKERS') 
                ? 'border-orange-500 bg-orange-50' 
                : 'border-gray-100 hover:border-gray-200 bg-gray-50'
            }`}>
              <div className="flex items-center gap-3">
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedReasons.includes('ICEBREAKERS')}
                  onChange={() => toggleReason('ICEBREAKERS')}
                />
                <span className="font-semibold text-gray-800 text-sm">Change icebreakers</span>
              </div>
              {selectedReasons.includes('ICEBREAKERS') && (
                <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </label>
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-200 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleConfirm}
            disabled={selectedReasons.length === 0}
            className={`flex-1 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all ${
              selectedReasons.length > 0 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Send Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotYetModal;

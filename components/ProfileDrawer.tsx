
import React from 'react';
// Fix: Removed STATUS_CONFIG, TAG_COLORS, and GENDER_ICONS as they are not exported from types.ts
import { User } from '../types';
import { STATUS_CONFIG as STATUS_STYLES, TAG_COLORS as TAG_STYLES, GENDER_ICONS as ICONS } from '../constants';

interface ProfileDrawerProps {
  user: User;
  onClose: () => void;
}

const ProfileDrawer: React.FC<ProfileDrawerProps> = ({ user, onClose }) => {
  const statusStyle = STATUS_STYLES[user.status];

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">User Profile</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">
            {/* Photos Grid */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Photos</h3>
              <div className="grid grid-cols-2 gap-2">
                <img 
                  src={user.photoUrl} 
                  alt={user.firstName} 
                  className="aspect-[3/4] object-cover rounded-2xl w-full border border-gray-100 shadow-sm"
                />
                {user.additionalPhotos.map((url, idx) => (
                  <img 
                    key={idx} 
                    src={url} 
                    alt={`${user.firstName} ${idx + 2}`} 
                    className="aspect-[3/4] object-cover rounded-2xl w-full border border-gray-100 shadow-sm"
                  />
                ))}
              </div>
            </div>

            {/* Basic Info */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{user.firstName}, {user.age}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">{user.city}</span>
                  <div className="flex items-center gap-1 text-gray-500">
                    {ICONS[user.gender]}
                    <span className="text-sm capitalize">{user.gender.toLowerCase()}</span>
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusStyle.color}`}>
                {statusStyle.label}
              </span>
            </div>

            {/* Tags */}
            {user.tags.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Current Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {user.tags.map(tag => (
                    <span key={tag} className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase ${TAG_STYLES[tag]}`}>
                      {tag.replace('_', ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Icebreakers */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Icebreakers</h3>
              {user.icebreakers.length > 0 ? (
                user.icebreakers.map((ib, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-xs font-bold text-gray-400 mb-1">{ib.question}</p>
                    <p className="text-sm text-gray-800 font-medium leading-relaxed">{ib.answer}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm italic text-gray-400">No icebreakers provided yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDrawer;


import React from 'react';
import { UserStatus, UserTag, Gender, City } from './types';

export const STATUS_CONFIG = {
  [UserStatus.TO_REVIEW]: { label: 'To Review', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  [UserStatus.NOT_YET]: { label: 'Not Yet', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  [UserStatus.ACCEPTED]: { label: 'Accepted', color: 'bg-green-100 text-green-800 border-green-200' },
  [UserStatus.REJECTED]: { label: 'Rejected', color: 'bg-red-100 text-red-800 border-red-200' },
};

export const TAG_COLORS: Record<UserTag, string> = {
  [UserTag.REFERRAL]: 'bg-purple-100 text-purple-700',
  [UserTag.INVITED]: 'bg-blue-100 text-blue-700',
  [UserTag.NEEDS_PICTURES]: 'bg-amber-100 text-amber-700',
  [UserTag.NEEDS_ICEBREAKERS]: 'bg-rose-100 text-rose-700',
  [UserTag.NEEDS_ACTION]: 'bg-gray-100 text-gray-700',
};

export const GENDER_ICONS = {
  [Gender.WOMAN]: (
    <svg className="w-4 h-4 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C8.69 2 6 4.69 6 8c0 2.96 2.15 5.42 5 5.91V17H9v2h3v3h2v-3h3v-2h-3v-3.09c2.85-.49 5-2.95 5-5.91 0-3.31-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
    </svg>
  ),
  [Gender.MAN]: (
    <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16 2v2h3.59L13 10.59V13h2.41L21 7.41V11h2V2h-9zM4 11v8c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-8c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2zm2 0h8v8H6v-8z"/>
    </svg>
  ),
  [Gender.OTHER]: (
    <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
    </svg>
  ),
};

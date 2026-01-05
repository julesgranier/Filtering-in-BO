
import React from 'react';
import { UserStatus, City, Gender, UserTag } from '../types';

interface FilterBarProps {
  statusFilter: UserStatus;
  setStatusFilter: (s: UserStatus) => void;
  cityFilter: string;
  setCityFilter: (c: string) => void;
  genderFilter: string;
  setGenderFilter: (g: string) => void;
  tagFilter: string;
  setTagFilter: (t: string) => void;
  startDate: string;
  setStartDate: (d: string) => void;
  endDate: string;
  setEndDate: (d: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  statusFilter, setStatusFilter,
  cityFilter, setCityFilter,
  genderFilter, setGenderFilter,
  tagFilter, setTagFilter,
  startDate, setStartDate,
  endDate, setEndDate
}) => {
  const statuses = [
    { id: UserStatus.TO_REVIEW, label: 'To review' },
    { id: UserStatus.ACCEPTED, label: 'Accepted' },
    { id: UserStatus.NOT_YET, label: 'Not yet' },
    { id: UserStatus.REJECTED, label: 'Rejected' },
  ];

  return (
    <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Status Tabs */}
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {statuses.map((s) => (
            <button
              key={s.id}
              onClick={() => setStatusFilter(s.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                statusFilter === s.id 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Dropdowns & Date Pickers */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">From</span>
            <input 
              type="date" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="bg-transparent text-sm text-gray-700 outline-none focus:ring-0 cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">To</span>
            <input 
              type="date" 
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="bg-transparent text-sm text-gray-700 outline-none focus:ring-0 cursor-pointer"
            />
          </div>

          <select 
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="text-sm border-gray-200 rounded-lg bg-gray-50 px-3 py-2 outline-none focus:ring-2 focus:ring-black/5"
          >
            <option value="ALL">All Cities</option>
            <option value={City.MAD}>Madrid (MAD)</option>
            <option value={City.BCN}>Barcelona (BCN)</option>
          </select>

          <select 
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            className="text-sm border-gray-200 rounded-lg bg-gray-50 px-3 py-2 outline-none focus:ring-2 focus:ring-black/5"
          >
            <option value="ALL">All Genders</option>
            <option value={Gender.WOMAN}>Women</option>
            <option value={Gender.MAN}>Men</option>
          </select>

          <select 
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
            className="text-sm border-gray-200 rounded-lg bg-gray-50 px-3 py-2 outline-none focus:ring-2 focus:ring-black/5"
          >
            <option value="ALL">All Tags</option>
            <option value={UserTag.REFERRAL}>Referral</option>
            <option value={UserTag.INVITED}>Invited</option>
            <option value={UserTag.NEEDS_ACTION}>Needs Action</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;

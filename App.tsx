
import React, { useState, useMemo } from 'react';
import { User, UserStatus, Gender, City, UserTag, NotYetReason, GlobalStats } from './types';
import { INITIAL_USERS } from './mockData';
import { STATUS_CONFIG, TAG_COLORS, GENDER_ICONS } from './constants';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import ProfileDrawer from './components/ProfileDrawer';
import NotYetModal from './components/NotYetModal';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [statusFilter, setStatusFilter] = useState<UserStatus>(UserStatus.TO_REVIEW);
  const [cityFilter, setCityFilter] = useState<string>('ALL');
  const [genderFilter, setGenderFilter] = useState<string>('ALL');
  const [tagFilter, setTagFilter] = useState<string>('ALL');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  const [selectedProfile, setSelectedProfile] = useState<User | null>(null);
  const [userForNotYet, setUserForNotYet] = useState<User | null>(null);
  const [activeActionMenu, setActiveActionMenu] = useState<string | null>(null);

  // Stats calculation
  const stats: GlobalStats = useMemo(() => {
    return {
      totalWomen: users.filter(u => u.gender === Gender.WOMAN).length,
      totalMen: users.filter(u => u.gender === Gender.MAN).length,
      madCount: users.filter(u => u.city === City.MAD).length,
      bcnCount: users.filter(u => u.city === City.BCN).length,
    };
  }, [users]);

  // Filtering and Sorting
  const filteredUsers = useMemo(() => {
    let result = users.filter(u => u.status === statusFilter);

    if (cityFilter !== 'ALL') {
      result = result.filter(u => u.city === cityFilter);
    }
    if (genderFilter !== 'ALL') {
      result = result.filter(u => u.gender === genderFilter);
    }
    if (tagFilter !== 'ALL') {
      result = result.filter(u => u.tags.includes(tagFilter as UserTag));
    }

    if (startDate) {
      const start = new Date(startDate).getTime();
      result = result.filter(u => new Date(u.registrationDate).getTime() >= start);
    }
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      const endMs = end.getTime();
      result = result.filter(u => new Date(u.registrationDate).getTime() <= endMs);
    }

    // Default Sorting for TO_REVIEW: Referral > Invited > Women > Newest
    if (statusFilter === UserStatus.TO_REVIEW) {
      result.sort((a, b) => {
        const aRef = a.tags.includes(UserTag.REFERRAL) ? 1 : 0;
        const bRef = b.tags.includes(UserTag.REFERRAL) ? 1 : 0;
        if (aRef !== bRef) return bRef - aRef;

        const aInv = a.tags.includes(UserTag.INVITED) ? 1 : 0;
        const bInv = b.tags.includes(UserTag.INVITED) ? 1 : 0;
        if (aInv !== bInv) return bInv - aInv;

        const aWom = a.gender === Gender.WOMAN ? 1 : 0;
        const bWom = b.gender === Gender.WOMAN ? 1 : 0;
        if (aWom !== bWom) return bWom - aWom;

        return new Date(b.registrationDate).getTime() - new Date(a.registrationDate).getTime();
      });
    } else {
      // For others, just newest first
      result.sort((a, b) => new Date(b.registrationDate).getTime() - new Date(a.registrationDate).getTime());
    }

    return result;
  }, [users, statusFilter, cityFilter, genderFilter, tagFilter, startDate, endDate]);

  const updateStatus = (userId: string, newStatus: UserStatus, feedbackTags: UserTag[] = []) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        let updatedTags = [...u.tags];
        
        // Remove old auto-tags if they exist
        updatedTags = updatedTags.filter(t => t !== UserTag.NEEDS_PICTURES && t !== UserTag.NEEDS_ICEBREAKERS);
        
        // Add new feedback tags
        updatedTags = [...new Set([...updatedTags, ...feedbackTags])];

        // "Notification" simulation
        if (newStatus === UserStatus.ACCEPTED) {
          console.log(`Sending SMS to ${u.firstName}: "You've been accepted to Mate!"`);
        } else if (newStatus === UserStatus.NOT_YET) {
          console.log(`Sending SMS from Blanca to ${u.firstName}: "Feedback: ${feedbackTags.join(', ')}"`);
        } else if (newStatus === UserStatus.REJECTED) {
          console.log(`Sending SMS to ${u.firstName}: "Mate is a curated community. Invite a girl friend to get accepted faster."`);
        }

        return { ...u, status: newStatus, tags: updatedTags };
      }
      return u;
    }));
    setActiveActionMenu(null);
  };

  const handleNotYetSubmit = (reasons: NotYetReason[]) => {
    if (userForNotYet) {
      const feedbackTags: UserTag[] = [];
      if (reasons.includes('PICTURES')) feedbackTags.push(UserTag.NEEDS_PICTURES);
      if (reasons.includes('ICEBREAKERS')) feedbackTags.push(UserTag.NEEDS_ICEBREAKERS);
      
      updateStatus(userForNotYet.id, UserStatus.NOT_YET, feedbackTags);
      setUserForNotYet(null);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: '2-digit'
    });
  };

  const toggleTag = (userId: string, tag: UserTag) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const hasTag = u.tags.includes(tag);
        const newTags = hasTag ? u.tags.filter(t => t !== tag) : [...u.tags, tag];
        return { ...u, tags: newTags };
      }
      return u;
    }));
    setActiveActionMenu(null);
  };

  return (
    <div className="min-h-screen pb-20">
      <Header stats={stats} users={users} />
      
      <FilterBar 
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        cityFilter={cityFilter}
        setCityFilter={setCityFilter}
        genderFilter={genderFilter}
        setGenderFilter={setGenderFilter}
        tagFilter={tagFilter}
        setTagFilter={setTagFilter}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
      />

      <main className="max-w-7xl mx-auto px-6 mt-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Photo</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">User</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">City</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">Gender</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Tags</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Registered</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.length > 0 ? filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div 
                        className="relative w-20 h-20 cursor-pointer group/photo hover:scale-[1.02] transition-transform duration-200"
                        onClick={() => setSelectedProfile(user)}
                      >
                        <img 
                          src={user.photoUrl} 
                          alt={user.firstName} 
                          className="w-full h-full rounded-2xl object-cover border border-gray-100 shadow-sm group-hover/photo:shadow-md transition-shadow"
                        />
                        {user.tags.includes(UserTag.REFERRAL) && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                            <span className="text-[10px] text-white">⭐</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover/photo:bg-black/5 rounded-2xl transition-colors flex items-center justify-center">
                           <div className="opacity-0 group-hover/photo:opacity-100 transition-opacity">
                             <svg className="w-6 h-6 text-white drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                             </svg>
                           </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900 text-base">{user.firstName}</div>
                      <div className="text-xs text-gray-500 font-medium">{user.age} years old</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded-md bg-gray-100 text-[10px] font-bold text-gray-600">
                        {user.city}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex p-1.5 bg-gray-50 rounded-lg">
                        {GENDER_ICONS[user.gender]}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${STATUS_CONFIG[user.status].color}`}>
                        {STATUS_CONFIG[user.status].label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1 max-w-[180px]">
                        {user.tags.map(tag => (
                          <span key={tag} className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold uppercase ${TAG_COLORS[tag]}`}>
                            {tag.replace('_', ' ')}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-gray-500">
                      {formatDate(user.registrationDate)}
                    </td>
                    <td className="px-6 py-4 text-right relative">
                      <button 
                        onClick={() => setActiveActionMenu(activeActionMenu === user.id ? null : user.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-900 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                        </svg>
                      </button>

                      {activeActionMenu === user.id && (
                        <div className="absolute right-6 top-12 w-48 bg-white border border-gray-100 shadow-xl rounded-xl z-20 py-2 animate-in fade-in zoom-in duration-100 origin-top-right">
                          <button 
                            onClick={() => { setSelectedProfile(user); setActiveActionMenu(null); }}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 font-medium"
                          >
                            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            View Profile
                          </button>
                          
                          <div className="h-[1px] bg-gray-50 my-1"></div>
                          
                          <div className="px-4 py-1 text-[9px] font-bold text-gray-400 uppercase tracking-widest">Change Status</div>
                          <button 
                            onClick={() => updateStatus(user.id, UserStatus.ACCEPTED)}
                            className="w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-green-50 flex items-center gap-3 font-medium"
                          >
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            Accept
                          </button>
                          <button 
                            onClick={() => setUserForNotYet(user)}
                            className="w-full text-left px-4 py-2 text-sm text-orange-600 hover:bg-orange-50 flex items-center gap-3 font-medium"
                          >
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            Not yet
                          </button>
                          <button 
                            onClick={() => updateStatus(user.id, UserStatus.REJECTED)}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 font-medium"
                          >
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            Reject
                          </button>

                          <div className="h-[1px] bg-gray-50 my-1"></div>

                          <div className="px-4 py-1 text-[9px] font-bold text-gray-400 uppercase tracking-widest">Toggle Tags</div>
                          <button 
                            onClick={() => toggleTag(user.id, UserTag.NEEDS_ACTION)}
                            className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 font-medium ${
                              user.tags.includes(UserTag.NEEDS_ACTION) ? 'text-blue-600' : 'text-gray-500'
                            }`}
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                            </svg>
                            {user.tags.includes(UserTag.NEEDS_ACTION) ? 'Remove Needs Action' : 'Add Needs Action'}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={8} className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-2">
                          <svg className="w-6 h-6 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                          </svg>
                        </div>
                        <p className="text-gray-500 font-medium">No users found matching these filters.</p>
                        <button 
                          onClick={() => {
                            setCityFilter('ALL');
                            setGenderFilter('ALL');
                            setTagFilter('ALL');
                            setStartDate('');
                            setEndDate('');
                          }}
                          className="text-sm text-blue-600 font-semibold hover:underline"
                        >
                          Clear all filters
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Overlays */}
      {selectedProfile && (
        <ProfileDrawer 
          user={selectedProfile} 
          onClose={() => setSelectedProfile(null)} 
        />
      )}

      {userForNotYet && (
        <NotYetModal 
          user={userForNotYet} 
          onClose={() => setUserForNotYet(null)} 
          onSubmit={handleNotYetSubmit}
        />
      )}

      {/* Click outside to close active menu */}
      {activeActionMenu && (
        <div 
          className="fixed inset-0 z-10" 
          onClick={() => setActiveActionMenu(null)}
        />
      )}
    </div>
  );
};

export default App;

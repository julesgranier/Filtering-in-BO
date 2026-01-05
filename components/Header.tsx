
import React from 'react';
import { GlobalStats, User, Gender, City } from '../types';

interface HeaderProps {
  stats: GlobalStats;
  users: User[];
}

const Header: React.FC<HeaderProps> = ({ stats, users }) => {
  const totalUsers = stats.totalWomen + stats.totalMen;
  const womenPercentage = totalUsers > 0 ? Math.round((stats.totalWomen / totalUsers) * 100) : 0;
  const menPercentage = 100 - womenPercentage;

  const getCityGenderStats = (city: City) => {
    const cityUsers = users.filter(u => u.city === city);
    const total = cityUsers.length;
    const women = cityUsers.filter(u => u.gender === Gender.WOMAN).length;
    if (total === 0) return { womenP: 0, menP: 0, total: 0 };
    const womenP = Math.round((women / total) * 100);
    return { womenP, menP: 100 - womenP, total };
  };

  const madStats = getCityGenderStats(City.MAD);
  const bcnStats = getCityGenderStats(City.BCN);

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Mate Curation</h1>
          <p className="text-sm text-gray-500 font-medium">Back-office management</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 items-center">
          {/* Global Ratio */}
          <div className="w-full sm:w-48">
            <div className="flex justify-between text-[10px] font-bold mb-1 uppercase tracking-wider text-gray-400">
              <span>Global: W{womenPercentage}%</span>
              <span>M{menPercentage}%</span>
            </div>
            <div className="h-2 w-full bg-blue-100 rounded-full overflow-hidden flex">
              <div 
                className="h-full bg-pink-500 transition-all duration-500" 
                style={{ width: `${womenPercentage}%` }}
              />
              <div 
                className="h-full bg-blue-500 transition-all duration-500" 
                style={{ width: `${menPercentage}%` }}
              />
            </div>
          </div>

          {/* City Specific Ratios */}
          <div className="flex flex-wrap gap-4 w-full sm:w-auto">
            <div className="flex flex-col w-32">
              <div className="flex justify-between text-[9px] font-bold mb-1 uppercase tracking-wider text-gray-400">
                <span>MAD ({madStats.total})</span>
                <span>W{madStats.womenP}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden flex">
                <div className="h-full bg-pink-400" style={{ width: `${madStats.womenP}%` }} />
                <div className="h-full bg-blue-400" style={{ width: `${madStats.menP}%` }} />
              </div>
            </div>

            <div className="flex flex-col w-32">
              <div className="flex justify-between text-[9px] font-bold mb-1 uppercase tracking-wider text-gray-400">
                <span>BCN ({bcnStats.total})</span>
                <span>W{bcnStats.womenP}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden flex">
                <div className="h-full bg-pink-400" style={{ width: `${bcnStats.womenP}%` }} />
                <div className="h-full bg-blue-400" style={{ width: `${bcnStats.menP}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

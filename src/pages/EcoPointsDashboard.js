import React from 'react';
import { Trophy, Leaf, TreePine, Award, TrendingUp, Star } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const EcoPointsDashboard = () => {
  const stats = {
    totalPoints: 2847,
    co2Saved: 45.2,
    treesSaved: 12,
    rank: 3,
    totalUsers: 1247
  };

  const monthlyData = [
    { month: 'Jan', points: 320, co2: 5.2 },
    { month: 'Feb', points: 450, co2: 7.1 },
    { month: 'Mar', points: 380, co2: 6.3 },
    { month: 'Apr', points: 520, co2: 8.4 },
    { month: 'May', points: 610, co2: 9.8 },
    { month: 'Jun', points: 567, co2: 8.7 }
  ];

  const packagingImpact = [
    { name: 'Cardboard', value: 35, color: '#8b5a3c' },
    { name: 'Biodegradable', value: 28, color: '#22c55e' },
    { name: 'Recycled Plastic', value: 20, color: '#3b82f6' },
    { name: 'Paper', value: 17, color: '#f59e0b' }
  ];

  const badges = [
    { name: 'CO₂ Hero', description: 'Saved 50kg+ CO₂', earned: false, icon: Leaf, color: 'green' },
    { name: 'Verified Eco-Seller', description: '100+ eco recommendations', earned: true, icon: Award, color: 'blue' },
    { name: 'Tree Saver', description: 'Equivalent to 10+ trees', earned: true, icon: TreePine, color: 'green' },
    { name: 'Sustainability Champion', description: '1000+ EcoPoints', earned: true, icon: Trophy, color: 'yellow' },
    { name: 'Zero Waste Warrior', description: 'Perfect month streak', earned: false, icon: Star, color: 'purple' }
  ];

  const leaderboard = [
    { rank: 1, name: 'EcoMaster2024', points: 3421, badge: '🏆' },
    { rank: 2, name: 'GreenGuru', points: 3156, badge: '🥈' },
    { rank: 3, name: 'You', points: 2847, badge: '🥉', isUser: true },
    { rank: 4, name: 'SustainableSeller', points: 2634, badge: '' },
    { rank: 5, name: 'EcoWarrior', points: 2401, badge: '' }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 mb-8 text-white">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">🎮 EcoPoints Dashboard</h1>
            <p className="text-green-100 text-lg">Track your sustainability impact and compete with others</p>
          </div>
          <div className="mt-4 md:mt-0 text-right">
            <div className="text-3xl font-bold">{stats.totalPoints.toLocaleString()}</div>
            <div className="text-green-200">Total EcoPoints</div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="h-8 w-8 text-yellow-600" />
          </div>
          <div className="text-2xl font-bold text-yellow-600 mb-1">#{stats.rank}</div>
          <div className="text-sm text-gray-600">Global Rank</div>
          <div className="text-xs text-green-600 mt-1">Top {Math.round((stats.rank / stats.totalUsers) * 100)}%</div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Leaf className="h-8 w-8 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-green-600 mb-1">{stats.co2Saved} kg</div>
          <div className="text-sm text-gray-600">CO₂ Saved</div>
          <div className="text-xs text-green-600 mt-1">↑ 18% this month</div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TreePine className="h-8 w-8 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-600 mb-1">{stats.treesSaved}</div>
          <div className="text-sm text-gray-600">Trees Saved</div>
          <div className="text-xs text-green-600 mt-1">Equivalent impact</div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-blue-600 mb-1">89%</div>
          <div className="text-sm text-gray-600">Efficiency Score</div>
          <div className="text-xs text-green-600 mt-1">↑ 5% this week</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Monthly Progress */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-xl font-semibold mb-4">Monthly Progress</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="points" fill="#22c55e" name="EcoPoints" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Packaging Impact */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-xl font-semibold mb-4">Packaging Impact Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={packagingImpact}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {packagingImpact.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Badges */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-xl font-semibold mb-6 flex items-center">
            <Award className="mr-2 text-yellow-500" />
            Achievement Badges
          </h2>
          <div className="space-y-4">
            {badges.map((badge, index) => {
              const IconComponent = badge.icon;
              return (
                <div
                  key={index}
                  className={`flex items-center p-4 rounded-xl border-2 transition-all ${
                    badge.earned
                      ? 'border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 shadow-sm'
                      : 'border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${
                    badge.earned ? 'bg-white shadow-sm' : 'bg-gray-200'
                  }`}>
                    <IconComponent
                      className={`h-6 w-6 ${
                        badge.earned
                          ? badge.color === 'green' ? 'text-green-500' :
                            badge.color === 'blue' ? 'text-blue-500' :
                            badge.color === 'yellow' ? 'text-yellow-500' :
                            badge.color === 'purple' ? 'text-purple-500' :
                            'text-green-500'
                          : 'text-gray-400'
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold ${badge.earned ? 'text-gray-800' : 'text-gray-500'}`}>
                      {badge.name}
                    </h3>
                    <p className={`text-sm ${badge.earned ? 'text-gray-600' : 'text-gray-400'}`}>
                      {badge.description}
                    </p>
                  </div>
                  {badge.earned && (
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">✓</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-xl font-semibold mb-6 flex items-center">
            <Trophy className="mr-2 text-yellow-500" />
            Global Leaderboard
          </h2>
          <div className="space-y-3">
            {leaderboard.map((user) => (
              <div
                key={user.rank}
                className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                  user.isUser
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 shadow-sm'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    user.rank === 1 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white' :
                    user.rank === 2 ? 'bg-gradient-to-r from-gray-400 to-gray-500 text-white' :
                    user.rank === 3 ? 'bg-gradient-to-r from-orange-400 to-orange-500 text-white' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {user.rank}
                  </div>
                  <div>
                    <div className={`font-semibold ${user.isUser ? 'text-green-800' : 'text-gray-800'}`}>
                      {user.name} {user.badge}
                    </div>
                    {user.isUser && (
                      <div className="text-xs text-green-600">That's you! 🎉</div>
                    )}
                  </div>
                </div>
                <div className={`font-bold ${user.isUser ? 'text-green-600' : 'text-gray-600'}`}>
                  {user.points.toLocaleString()} pts
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl text-center border border-blue-200">
            <p className="text-sm text-blue-700 font-medium">
              You're in the top {Math.round((stats.rank / stats.totalUsers) * 100)}% of users! 🎉
            </p>
            <p className="text-xs text-blue-600 mt-1">
              Keep up the great work to climb higher!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EcoPointsDashboard;
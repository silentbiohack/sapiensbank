'use client';

import React from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, Activity, Calendar } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-slate-400">Financial data analysis and insights</p>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">NISI</p>
                <p className="text-2xl font-bold text-white">1065</p>
              </div>
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-cyan-400 h-2 rounded-full" style={{width: '75%'}}></div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">ELIT</p>
                <p className="text-2xl font-bold text-white">648</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{width: '60%'}}></div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">ESSE</p>
                <p className="text-2xl font-bold text-white">892</p>
              </div>
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-emerald-400 h-2 rounded-full" style={{width: '85%'}}></div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">EXCEPTEUR</p>
                <p className="text-2xl font-bold text-white">1247</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-purple-400" />
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-purple-400 h-2 rounded-full" style={{width: '90%'}}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Line Chart */}
          <div className="lg:col-span-2 bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Performance Trends</h3>
              <div className="flex space-x-4">
                <span className="text-sm text-slate-400">2021-2025</span>
              </div>
            </div>
            <div className="h-64 flex items-end space-x-2">
              {/* Simulated line chart with bars */}
              {[30, 45, 35, 50, 40, 60, 45, 70, 55, 75, 65, 80, 70, 85, 75, 90].map((height, index) => (
                <div key={index} className="flex-1 bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t opacity-80" style={{height: `${height}%`}}></div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-slate-400">
              <span>2021</span>
              <span>2022</span>
              <span>2023</span>
              <span>2024</span>
              <span>2025</span>
            </div>
          </div>

          {/* Right Side Stats */}
          <div className="space-y-6">
            {/* Calendar Widget */}
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-4">LOREM</h3>
              <div className="grid grid-cols-7 gap-1 text-xs">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                  <div key={day} className="text-center text-slate-400 p-2">{day}</div>
                ))}
                {Array.from({length: 35}, (_, i) => (
                  <div key={i} className={`text-center p-2 rounded ${
                    i === 15 ? 'bg-cyan-500 text-white' : 
                    i > 5 && i < 30 ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600'
                  }`}>
                    {i > 5 && i < 30 ? i - 5 : ''}
                  </div>
                ))}
              </div>
            </div>

            {/* Circular Progress */}
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="relative w-16 h-16 mx-auto mb-2">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle cx="32" cy="32" r="28" stroke="#374151" strokeWidth="4" fill="none" />
                      <circle cx="32" cy="32" r="28" stroke="#06b6d4" strokeWidth="4" fill="none" strokeDasharray="175" strokeDashoffset="45" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-white">478</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400">LOREM</p>
                </div>
                <div className="text-center">
                  <div className="relative w-16 h-16 mx-auto mb-2">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle cx="32" cy="32" r="28" stroke="#374151" strokeWidth="4" fill="none" />
                      <circle cx="32" cy="32" r="28" stroke="#3b82f6" strokeWidth="4" fill="none" strokeDasharray="175" strokeDashoffset="70" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-white">618</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400">IPSUM</p>
                </div>
                <div className="text-center">
                  <div className="relative w-16 h-16 mx-auto mb-2">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle cx="32" cy="32" r="28" stroke="#374151" strokeWidth="4" fill="none" />
                      <circle cx="32" cy="32" r="28" stroke="#10b981" strokeWidth="4" fill="none" strokeDasharray="175" strokeDashoffset="35" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-white">521</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400">DOLOR</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Bar Chart */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-6">Revenue Analysis</h3>
            <div className="flex items-end space-x-3 h-32">
              {[60, 80, 45, 90, 70, 85, 55, 95, 75].map((height, index) => (
                <div key={index} className="flex-1 bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t" style={{height: `${height}%`}}></div>
              ))}
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">• 1047</span>
                <span className="text-cyan-400">NISI 87%</span>
                <span className="text-blue-400">ELIT 54%</span>
              </div>
            </div>
          </div>

          {/* Right Bottom Stats */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-6">Key Metrics</h3>
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center">
                <div className="relative w-16 h-16 mx-auto mb-2">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" stroke="#374151" strokeWidth="4" fill="none" />
                    <circle cx="32" cy="32" r="28" stroke="#06b6d4" strokeWidth="4" fill="none" strokeDasharray="175" strokeDashoffset="50" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-white">136</span>
                  </div>
                </div>
                <p className="text-xs text-slate-400">MAGNA</p>
              </div>
              <div className="text-center">
                <div className="relative w-16 h-16 mx-auto mb-2">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" stroke="#374151" strokeWidth="4" fill="none" />
                    <circle cx="32" cy="32" r="28" stroke="#3b82f6" strokeWidth="4" fill="none" strokeDasharray="175" strokeDashoffset="25" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-white">459</span>
                  </div>
                </div>
                <p className="text-xs text-slate-400">VELIT</p>
              </div>
              <div className="text-center">
                <div className="relative w-16 h-16 mx-auto mb-2">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" stroke="#374151" strokeWidth="4" fill="none" />
                    <circle cx="32" cy="32" r="28" stroke="#10b981" strokeWidth="4" fill="none" strokeDasharray="175" strokeDashoffset="40" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-white">357</span>
                  </div>
                </div>
                <p className="text-xs text-slate-400">DOLOR</p>
              </div>
              <div className="text-center">
                <div className="relative w-16 h-16 mx-auto mb-2">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" stroke="#374151" strokeWidth="4" fill="none" />
                    <circle cx="32" cy="32" r="28" stroke="#8b5cf6" strokeWidth="4" fill="none" strokeDasharray="175" strokeDashoffset="30" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-white">563</span>
                  </div>
                </div>
                <p className="text-xs text-slate-400">CULPA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
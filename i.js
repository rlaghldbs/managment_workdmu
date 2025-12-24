import { useState } from 'react';
import svgPaths from "../imports/svg-ifga9xtgwa";
import imgImage1 from "figma:asset/d8c352d7b9b5dd7d6b67c379b0de8047f4e56a7a.png";

const navItems = [
  { id: 'dashboard', label: '대시보드', icon: 'createDashboard' },
  { id: 'register', label: '행사등록', icon: 'plusCircle' },
  { id: 'management', label: '명단관리', icon: 'usersAlt' },
  { id: 'statistics', label: '통계분석', icon: 'chart' },
  { id: 'settings', label: '설정', icon: 'bright' },
];

const iconPaths = {
  createDashboard: svgPaths.p2eec8000,
  plusCircle: svgPaths.p375d2000,
  usersAlt: svgPaths.p17977300,
  chart: svgPaths.pd018200,
  bright: svgPaths.p39d52e00,
};

function StatCard({ title, value, gradient }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl ${gradient} p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
      <div className="relative z-10">
        <p className="text-white/90 mb-2">{title}</p>
        <p className="text-white font-bold text-4xl">{value}</p>
      </div>
      <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={imgImage1} alt="Logo" className="h-9 object-contain" />
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-slate-600">안녕하세요, <span className="font-semibold text-slate-900">김관리</span>님</p>
              <p className="text-sm text-slate-500">학생처</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
              김
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white/80 backdrop-blur-md border-r border-slate-200 min-h-[calc(100vh-73px)] sticky top-[73px]">
          <nav className="p-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeNav === item.id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d={iconPaths[item.icon]} />
                </svg>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatCard
                title="진행중 행사"
                value="2건"
                gradient="bg-gradient-to-br from-blue-500 to-blue-600"
              />
              <StatCard
                title="오늘 참여자"
                value="154명"
                gradient="bg-gradient-to-br from-indigo-500 to-indigo-600"
              />
              <StatCard
                title="평균 출석률"
                value="89%"
                gradient="bg-gradient-to-br from-purple-500 to-purple-600"
              />
            </div>

            {/* Recent Events Table */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6">
              <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                최근 행사 목록 (Quick View)
              </h2>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-3 px-4 font-semibold text-slate-700 text-sm">상태</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-700 text-sm">행사명</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-700 text-sm">일시</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-700 text-sm">주관부서</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-700 text-sm">담당자</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-700 text-sm">관리</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          진행중
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-900">2024 신입생 오리엔테이션</td>
                      <td className="py-4 px-4 text-slate-600">2024.03.02 09:00</td>
                      <td className="py-4 px-4 text-slate-600">학생처</td>
                      <td className="py-4 px-4 text-slate-600">김관리</td>
                      <td className="py-4 px-4">
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm hover:underline">
                          상세보기
                        </button>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          예정
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-900">학부모 간담회</td>
                      <td className="py-4 px-4 text-slate-600">2024.03.15 14:00</td>
                      <td className="py-4 px-4 text-slate-600">총무처</td>
                      <td className="py-4 px-4 text-slate-600">이담당</td>
                      <td className="py-4 px-4">
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm hover:underline">
                          상세보기
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-200 flex justify-center">
                <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  전체 행사 보기
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-4 flex items-center justify-between hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d={iconPaths.plusCircle} />
                  </svg>
                  <span className="font-semibold">새 행사 등록</span>
                </div>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              
              <button className="bg-white/80 backdrop-blur-md text-slate-700 rounded-xl p-4 flex items-center justify-between hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 border border-slate-200">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d={iconPaths.chart} />
                  </svg>
                  <span className="font-semibold">통계 보고서</span>
                </div>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
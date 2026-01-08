
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg">
              <i className="fas fa-magic text-xl"></i>
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">AI 悦色</h1>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-500">
            <a href="#" className="text-indigo-600">色彩测试</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">穿搭灵感</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">关于我们</a>
          </nav>
        </div>
      </header>
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 py-8">
        {children}
      </main>
      <footer className="bg-white border-t border-gray-200 py-8 text-center text-gray-400 text-sm">
        <p>© 2024 AI 悦色色彩实验室 | 科技赋能美丽</p>
      </footer>
    </div>
  );
};


import React, { useState } from 'react';
import { editImageWithPrompt } from '../services/geminiService.ts';

interface Props {
  originalImage: string;
  onBack: () => void;
}

export const EditInterface: React.FC<Props> = ({ originalImage, onBack }) => {
  const [prompt, setPrompt] = useState('');
  const [currentImage, setCurrentImage] = useState(originalImage);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEdit = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      const editedBase64 = await editImageWithPrompt(originalImage, prompt);
      setCurrentImage(editedBase64);
      setPrompt('');
    } catch (err: any) {
      setError(err.message || "生成失败，请重试。");
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    "换上一件克莱因蓝色的衬衫",
    "给我加一个复古滤镜",
    "背景换成极简主义的灰白背景",
    "换上金色的复古耳饰",
    "佩戴一条简约的银色项链"
  ];

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex flex-col md:flex-row h-full">
        {/* Preview Section */}
        <div className="flex-1 bg-gray-100 flex items-center justify-center p-6 relative">
          <div className="relative group max-w-sm w-full">
            <img 
              src={currentImage.startsWith('data:') ? currentImage : `data:image/jpeg;base64,${currentImage}`} 
              alt="Preview" 
              className="w-full h-auto rounded-2xl shadow-xl transition-all duration-500"
            />
            {isLoading && (
              <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-indigo-600 font-bold animate-pulse">正在利用 AI 为您换装...</p>
              </div>
            )}
          </div>
          <button 
            onClick={onBack}
            className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-gray-600 hover:text-indigo-600 transition-colors"
          >
            <i className="fas fa-arrow-left"></i>
          </button>
        </div>

        {/* Controls Section */}
        <div className="w-full md:w-[400px] p-8 flex flex-col border-l border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">深度定制</h2>
          <p className="text-gray-500 text-sm mb-8">输入您想尝试的穿搭改动，例如“换成酒红色的上衣”或“加一个简约项链”。</p>

          <div className="space-y-4 mb-8">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="例如：换上墨绿色的上装，并调整肤色为暖调..."
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none h-32"
            />
            
            {error && <p className="text-red-500 text-xs italic">{error}</p>}

            <button 
              onClick={handleEdit}
              disabled={isLoading || !prompt.trim()}
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:active:scale-100"
            >
              {isLoading ? '生成中...' : '生成穿搭效果'}
            </button>
          </div>

          <div className="mt-auto">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-4">快捷灵感</p>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((p, idx) => (
                <button 
                  key={idx}
                  onClick={() => setPrompt(p)}
                  className="px-3 py-2 bg-gray-50 text-gray-600 text-xs rounded-lg hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200 transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

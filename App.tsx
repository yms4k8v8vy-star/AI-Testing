
import React, { useState } from 'react';
import { Layout } from './components/Layout.tsx';
import { ImageSelector } from './components/ImageSelector.tsx';
import { AnalysisCard } from './components/AnalysisCard.tsx';
import { EditInterface } from './components/EditInterface.tsx';
import { analyzeImage } from './services/geminiService.ts';
import { AppState, ColorAnalysis } from './types.ts';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ColorAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = async (base64: string) => {
    setUploadedImage(base64);
    setState(AppState.ANALYZING);
    setError(null);
    try {
      const result = await analyzeImage(base64);
      setAnalysis(result);
      setState(AppState.RESULT);
    } catch (err: any) {
      console.error(err);
      setError("分析过程中出现错误，请确保照片面部清晰并重试。");
      setState(AppState.IDLE);
    }
  };

  const handleReset = () => {
    setState(AppState.IDLE);
    setUploadedImage(null);
    setAnalysis(null);
    setError(null);
  };

  return (
    <Layout>
      <div className="transition-all duration-500 ease-in-out">
        {state === AppState.IDLE && (
          <div className="max-w-3xl mx-auto space-y-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-2xl text-sm flex items-center animate-bounce">
                <i className="fas fa-exclamation-circle mr-3"></i>
                {error}
              </div>
            )}
            <ImageSelector onImageSelected={handleImageSelected} />
            
            <section className="mt-12">
              <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
                <span className="w-1 h-6 bg-indigo-600 rounded-full mr-3"></span>
                功能亮点
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-4">
                    <i className="fas fa-palette text-xl"></i>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">精准色彩分析</h4>
                  <p className="text-gray-500 text-sm">基于四季色彩理论，识别你的个人肤色基调，寻找命定色盘。</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-2xl flex items-center justify-center mb-4">
                    <i className="fas fa-gem text-xl"></i>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">穿搭配饰专家</h4>
                  <p className="text-gray-500 text-sm">不仅是衣服，连项链、耳饰的形状与颜色都为你量身打造。</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-pink-50 text-pink-500 rounded-2xl flex items-center justify-center mb-4">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                      <path d="M16.5,10L13,2H11L7.5,10c-1.1,0.5-2,1.6-2,3c0,1,0.5,1.9,1.2,2.5L5,22h14l-1.7-6.5C18,14.9,18.5,14,18.5,13 C18.5,11.6,17.6,10.5,16.5,10z M12,4.5l2.2,5H9.8L12,4.5z M7.5,13c0-0.8,0.7-1.5,1.5-1.5s1.5,0.7,1.5,1.5s-0.7,1.5-1.5,1.5 S7.5,13.8,7.5,13z M15,14.5c-0.8,0-1.5-0.7-1.5-1.5s0.7-1.5,1.5-1.5s1.5,0.7,1.5,1.5S15.8,14.5,15,14.5z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">AI 魔法换装</h4>
                  <p className="text-gray-500 text-sm">通过简单的文字描述，即刻在照片中预览不同色彩与风格的穿搭。</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {state === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="relative">
               <div className="w-24 h-24 border-8 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                  <i className="fas fa-brain text-2xl text-indigo-600"></i>
               </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mt-8">色彩专家正在就位...</h2>
            <p className="text-gray-500 mt-2">正在分析肤色、脸型和最适配的色盘建议</p>
          </div>
        )}

        {state === AppState.RESULT && analysis && (
          <AnalysisCard 
            analysis={analysis} 
            onEditRequested={() => setState(AppState.EDITING)} 
            onReset={handleReset}
          />
        )}

        {state === AppState.EDITING && uploadedImage && (
          <EditInterface 
            originalImage={uploadedImage} 
            onBack={() => setState(AppState.RESULT)} 
          />
        )}
      </div>
    </Layout>
  );
};

export default App;

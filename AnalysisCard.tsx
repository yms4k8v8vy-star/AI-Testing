
import React from 'react';
import { ColorAnalysis } from '../types.ts';

interface Props {
  analysis: ColorAnalysis;
  onEditRequested: () => void;
  onReset: () => void;
}

export const AnalysisCard: React.FC<Props> = ({ analysis, onEditRequested, onReset }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Basic Info Card */}
        <div className="flex-1 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-800">个人色彩报告</h3>
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-wider">
              {analysis.seasonType}
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-gray-400 text-xs mb-1">肤色</p>
              <p className="font-bold text-gray-700">{analysis.skinTone}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-gray-400 text-xs mb-1">脸型</p>
              <p className="font-bold text-gray-700">{analysis.faceShape}</p>
            </div>
          </div>
          
          <div className="mt-6">
            <h4 className="text-sm font-bold text-gray-800 mb-2">色彩专家建议</h4>
            <p className="text-gray-600 text-sm leading-relaxed">{analysis.skinToneDescription}</p>
          </div>
        </div>

        {/* Styling Suggestions */}
        <div className="flex-1 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">穿搭方案</h3>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-400 mb-2 font-medium">推荐色盘</p>
              <div className="flex space-x-3">
                {analysis.recommendations.clothingColors.map((color, idx) => (
                  <div 
                    key={idx} 
                    className="group relative flex flex-col items-center"
                    title={color}
                  >
                    <div 
                      className="w-8 h-8 rounded-full shadow-inner border border-gray-100 transition-transform hover:scale-125"
                      style={{ backgroundColor: getCssColor(color) }}
                    />
                  </div>
                ))}
              </div>
              <p className="mt-2 text-xs text-gray-500 italic">“{analysis.recommendations.clothingColorReason}”</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">首饰色调</p>
                <p className="text-sm font-semibold">{analysis.recommendations.jewelryColor}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">配饰形状</p>
                <p className="text-sm font-semibold">{analysis.recommendations.jewelryShape}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {/* Detailed Recommendations */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">发型 & 美妆</h3>
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {analysis.recommendations.hairstyles.map((style, idx) => (
                <span key={idx} className="px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-xs font-medium border border-pink-100">
                  {style}
                </span>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-2">{analysis.recommendations.makeupTips}</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-6 rounded-3xl shadow-lg text-white flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2">AI 智能试穿</h3>
            <p className="text-indigo-100 text-sm mb-4">想看看这些颜色穿在身上的效果吗？或者尝试更换一个特定的色系？</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={onEditRequested}
              className="flex-1 bg-white text-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-md active:scale-95"
            >
              立刻预览
            </button>
            <button 
              onClick={onReset}
              className="px-4 py-3 bg-indigo-500/30 text-white rounded-xl font-medium hover:bg-indigo-500/50 transition-colors active:scale-95"
            >
              重新测试
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper to guess CSS color from common names
const getCssColor = (colorName: string): string => {
  const map: Record<string, string> = {
    '米色': '#F5F5DC',
    '藏蓝': '#000080',
    '莫兰迪色': '#9A9F96',
    '酒红': '#800000',
    '墨绿': '#006400',
    '焦糖': '#af6f09',
    '薰衣草': '#E6E6FA',
    '薄荷绿': '#98FF98',
    '珊瑚粉': '#FF7F50',
    '克莱因蓝': '#002FA7',
    '象牙白': '#FFFFF0',
    '燕麦色': '#D2B48C'
  };
  return map[colorName] || '#CBD5E1';
};

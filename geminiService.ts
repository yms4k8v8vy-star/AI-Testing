
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ColorAnalysis } from "../types.ts";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeImage = async (base64Image: string): Promise<ColorAnalysis> => {
  const model = 'gemini-3-flash-preview';
  const prompt = "作为一个专业的色彩形象顾问，请分析这张照片中的人。识别肤色（色调和深浅）、脸型、以及所属的四季色彩理论（春夏秋冬）。并给出最适合的上衣服饰颜色（5个）、项链配饰的理想颜色和形状、耳钉的颜色和形状、以及推荐的发型。请以中文回答，并严格按照JSON格式输出。";

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          skinTone: { type: Type.STRING },
          skinToneDescription: { type: Type.STRING },
          faceShape: { type: Type.STRING },
          seasonType: { type: Type.STRING },
          recommendations: {
            type: Type.OBJECT,
            properties: {
              clothingColors: { type: Type.ARRAY, items: { type: Type.STRING } },
              clothingColorReason: { type: Type.STRING },
              jewelryColor: { type: Type.STRING },
              jewelryShape: { type: Type.STRING },
              earringShape: { type: Type.STRING },
              hairstyles: { type: Type.ARRAY, items: { type: Type.STRING } },
              makeupTips: { type: Type.STRING }
            },
            required: ["clothingColors", "jewelryColor", "jewelryShape", "earringShape", "hairstyles"]
          }
        },
        required: ["skinTone", "faceShape", "seasonType", "recommendations"]
      }
    }
  });

  return JSON.parse(response.text) as ColorAnalysis;
};

export const editImageWithPrompt = async (base64Image: string, editPrompt: string): Promise<string> => {
  const model = 'gemini-2.5-flash-image';
  
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: `保持人物主体不变，根据以下要求进行图像修改并生成新的穿搭效果：${editPrompt}。请只返回生成的图片。` }
      ]
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("未能生成预览图，请尝试更具体的描述。");
};

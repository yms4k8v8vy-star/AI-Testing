
import React, { useRef, useState } from 'react';

interface Props {
  onImageSelected: (base64: string) => void;
}

export const ImageSelector: React.FC<Props> = ({ onImageSelected }) => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      alert("无法访问摄像头，请检查权限。");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const base64 = canvasRef.current.toDataURL('image/jpeg').split(',')[1];
        stopCamera();
        onImageSelected(base64);
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsCameraActive(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1];
        onImageSelected(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-sm border border-gray-100 min-h-[400px]">
      {!isCameraActive ? (
        <div className="text-center">
          <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-camera text-3xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">开始你的色彩之旅</h2>
          <p className="text-gray-500 mb-8 max-w-sm">上传一张正面清晰的照片，或直接拍照。我们将为你分析最适合的色彩方案。</p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={startCamera}
              className="flex items-center justify-center px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-md active:scale-95"
            >
              <i className="fas fa-video mr-2"></i> 立即拍照
            </button>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center px-8 py-3 bg-white text-indigo-600 border border-indigo-200 rounded-xl hover:bg-indigo-50 transition-all shadow-sm active:scale-95"
            >
              <i className="fas fa-upload mr-2"></i> 上传照片
            </button>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            className="hidden" 
            accept="image/*"
          />
        </div>
      ) : (
        <div className="relative w-full max-w-md">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full rounded-3xl shadow-2xl mirror border-4 border-white"
          />
          <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-4">
            <button 
              onClick={capturePhoto}
              className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-indigo-600 text-indigo-600 hover:scale-110 transition-transform active:scale-90"
            >
              <i className="fas fa-camera text-2xl"></i>
            </button>
            <button 
              onClick={stopCamera}
              className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-xl text-white hover:bg-red-600 transition-colors"
            >
              <i className="fas fa-times text-2xl"></i>
            </button>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

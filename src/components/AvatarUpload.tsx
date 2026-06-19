import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface AvatarUploadProps {
  onUpload: (imageSrc: string) => void;
  currentImage?: string | null;
}

export default function AvatarUpload({ onUpload, currentImage }: AvatarUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      processFile(file);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
      onUpload(result);
    };
    reader.readAsDataURL(file);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`upload-zone relative w-full aspect-square max-w-xs mx-auto rounded-3xl border-3 border-dashed cursor-pointer transition-all duration-300 ${
          isDragging
            ? 'border-primary-500 bg-primary-50 scale-105 shadow-xl'
            : preview
            ? 'border-transparent bg-transparent'
            : 'border-gray-300 hover:border-primary-400 hover:bg-cream-50'
        }`}
      >
        {preview ? (
          <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl glow-effect">
            <img
              src={preview}
              alt="头像预览"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <button
              onClick={handleClear}
              className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-gray-600 hover:bg-white hover:text-red-500 transition-all shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="text-white text-sm font-medium drop-shadow-lg">
                点击更换头像
              </span>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center mb-4 shadow-inner">
              {isDragging ? (
                <ImageIcon className="w-10 h-10 text-primary-500 animate-bounce" />
              ) : (
                <Upload className="w-10 h-10 text-primary-500" />
              )}
            </div>
            <p className="text-gray-700 font-medium mb-1">
              {isDragging ? '松开上传头像' : '上传你的头像'}
            </p>
            <p className="text-gray-400 text-sm">
              支持拖拽或点击选择图片
            </p>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}

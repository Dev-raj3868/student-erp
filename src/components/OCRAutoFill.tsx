import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Camera, Upload, Loader2, ScanLine } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface OCRAutoFillProps {
  onTextExtracted: (text: string) => void;
  placeholder?: string;
  className?: string;
}

export const OCRAutoFill: React.FC<OCRAutoFillProps> = ({ 
  onTextExtracted, 
  placeholder = "Upload image or use camera to extract text...",
  className = ""
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedText, setExtractedText] = useState('');
  const [showCamera, setShowCamera] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  const processImage = async (imageFile: File | Blob) => {
    setIsProcessing(true);
    try {
      // Convert image to base64
      const arrayBuffer = await imageFile.arrayBuffer();
      const base64Image = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));

      const { data, error } = await supabase.functions.invoke('ocr-extract', {
        body: { 
          image: base64Image,
          mimeType: imageFile.type || 'image/jpeg'
        }
      });

      if (error) throw error;

      const text = data.text || '';
      setExtractedText(text);
      onTextExtracted(text);
      
      toast({
        title: "Text Extracted",
        description: `Extracted: "${text.substring(0, 50)}${text.length > 50 ? '...' : ''}"`
      });
    } catch (error) {
      console.error('Error processing image:', error);
      toast({
        title: "OCR Error",
        description: "Failed to extract text from image. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      processImage(file);
    } else {
      toast({
        title: "Invalid File",
        description: "Please select a valid image file.",
        variant: "destructive"
      });
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setShowCamera(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      toast({
        title: "Camera Error",
        description: "Unable to access camera. Please check permissions.",
        variant: "destructive"
      });
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0);
        
        canvas.toBlob((blob) => {
          if (blob) {
            processImage(blob);
            stopCamera();
          }
        }, 'image/jpeg', 0.8);
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Input
            value={extractedText}
            onChange={(e) => {
              setExtractedText(e.target.value);
              onTextExtracted(e.target.value);
            }}
            placeholder={placeholder}
            className="pr-24"
          />
          <div className="absolute right-1 top-1/2 -translate-y-1/2 flex gap-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
              className="h-8 w-8 p-0 text-muted-foreground hover:text-primary"
            >
              {isProcessing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={startCamera}
              disabled={isProcessing}
              className="h-8 w-8 p-0 text-muted-foreground hover:text-primary"
            >
              <Camera className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />

      {showCamera && (
        <div className="relative bg-black rounded-lg overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full max-h-64 object-cover"
          />
          <canvas ref={canvasRef} className="hidden" />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            <Button
              onClick={capturePhoto}
              className="bg-white/90 text-black hover:bg-white"
            >
              <ScanLine className="h-4 w-4 mr-2" />
              Capture & Extract
            </Button>
            <Button
              onClick={stopCamera}
              variant="secondary"
              className="bg-gray-800/90 text-white hover:bg-gray-800"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
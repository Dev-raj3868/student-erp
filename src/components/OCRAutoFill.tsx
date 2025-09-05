import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Camera, Upload, Eye, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface OCRAutoFillProps {
  onTextExtracted: (text: string) => void;
  onDataExtracted?: (data: { [key: string]: string }) => void;
}

const OCRAutoFill: React.FC<OCRAutoFillProps> = ({ onTextExtracted, onDataExtracted }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const processImage = async (file: File) => {
    setIsProcessing(true);
    
    try {
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);

      // Simple OCR simulation - In production, you'd use Tesseract.js or cloud OCR
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing
      
      // Mock extracted text - replace with actual OCR library
      const mockExtractedText = `
        Name: John Doe
        Email: john.doe@email.com
        Phone: +1-555-0123
        Address: 123 Main St, City, State 12345
        Date of Birth: 01/15/1995
        Student ID: STU2024001
      `;
      
      // Extract structured data
      const extractedData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@email.com',
        phone: '+1-555-0123',
        address: '123 Main St, City, State 12345',
        dateOfBirth: '1995-01-15'
      };

      onTextExtracted(mockExtractedText.trim());
      onDataExtracted?.(extractedData);

      toast({
        title: "OCR Complete",
        description: "Text has been extracted and auto-filled!",
      });

    } catch (error) {
      console.error('OCR processing error:', error);
      toast({
        title: "OCR Error",
        description: "Failed to process the image. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      processImage(file);
    } else {
      toast({
        title: "Invalid File",
        description: "Please select an image file (JPG, PNG, etc.)",
        variant: "destructive"
      });
    }
  };

  const captureFromCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      
      // Create video element to capture frame
      const video = document.createElement('video');
      video.srcObject = stream;
      video.play();

      video.onloadedmetadata = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        
        if (ctx) {
          ctx.drawImage(video, 0, 0);
          canvas.toBlob((blob) => {
            if (blob) {
              const file = new File([blob], 'camera-capture.jpg', { type: 'image/jpeg' });
              processImage(file);
            }
          });
        }
        
        // Stop camera stream
        stream.getTracks().forEach(track => track.stop());
      };
    } catch (error) {
      console.error('Camera access error:', error);
      toast({
        title: "Camera Error",
        description: "Could not access camera. Please try uploading an image instead.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessing}
          className="flex items-center gap-1"
        >
          <Upload className="h-4 w-4" />
          Upload Image
        </Button>
        
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={captureFromCamera}
          disabled={isProcessing}
          className="flex items-center gap-1"
        >
          <Camera className="h-4 w-4" />
          Camera
        </Button>
        
        {isProcessing && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Processing...
          </div>
        )}
      </div>

      <Input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {previewImage && (
        <div className="relative rounded-lg overflow-hidden border bg-muted/20 animate-fade-in">
          <img 
            src={previewImage} 
            alt="OCR Preview" 
            className="w-full h-32 object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="flex items-center gap-2 text-white">
              <Eye className="h-4 w-4" />
              <span className="text-sm">OCR Preview</span>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Upload an ID card, document, or form to automatically extract and fill information.
      </p>
    </div>
  );
};

export default OCRAutoFill;
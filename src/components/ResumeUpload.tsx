import { useState, useRef } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Upload, FileText, Check, AlertCircle, Shield, Award, Target } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ResumeUploadProps {
  profileData: { name: string; email: string };
  onUploadComplete: () => void;
}

export function ResumeUpload({ profileData, onUploadComplete }: ResumeUploadProps) {
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      handleUpload(file);
    }
  };

  const handleUpload = async (file: File) => {
    setUploadStatus('uploading');
    
    // Simulate upload process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate success (in real app, you'd handle actual upload)
    setUploadStatus('success');
  };

  const handleAnalyzeResume = () => {
    onUploadComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Tricolor header */}
      <div className="h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <Upload className="text-white" size={32} />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl text-gray-900 mb-6 font-semibold">
            Upload Your Resume Document
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Submit your resume for comprehensive analysis. Our advanced system will evaluate your qualifications 
            and match you with suitable government-approved internship opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="bg-white border-gray-200 shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Shield className="text-blue-600 mr-3" size={24} />
              <h2 className="text-gray-900 text-xl font-semibold">Secure Document Upload</h2>
            </div>
            
            {uploadStatus === 'idle' || uploadStatus === 'error' ? (
              <div
                className="border-2 border-dashed border-gray-300 hover:border-blue-500 rounded-xl p-12 text-center cursor-pointer transition-all duration-300 group bg-gray-50 hover:bg-blue-50"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="text-gray-500 group-hover:text-blue-600 mx-auto mb-4 transition-colors duration-300" size={48} />
                <p className="text-gray-700 mb-2 font-medium">Click to upload your resume</p>
                <p className="text-gray-500 text-sm">PDF, DOC, or DOCX files accepted (Max 10MB)</p>
                <div className="mt-4 text-xs text-gray-400 flex items-center justify-center">
                  <Shield size={14} className="mr-1" />
                  <span>SSL encrypted secure upload</span>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            ) : uploadStatus === 'uploading' ? (
              <div className="text-center p-12">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-900 mb-2 font-medium">Processing your document...</p>
                <p className="text-gray-600 text-sm">Our AI is analyzing your qualifications</p>
              </div>
            ) : (
              <div className="text-center p-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-green-300">
                  <Check className="text-green-600" size={32} />
                </div>
                <p className="text-gray-900 mb-2 font-medium">Document processed successfully!</p>
                <p className="text-gray-600 text-sm mb-6">Your profile has been analyzed and matched</p>
                <Button
                  onClick={handleAnalyzeResume}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 transition-all duration-300 hover:shadow-lg font-medium"
                >
                  View Internship Recommendations
                </Button>
              </div>
            )}

            {uploadedFile && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center">
                  <FileText className="text-blue-600 mr-3" size={20} />
                  <div>
                    <p className="text-gray-900 font-medium">{uploadedFile.name}</p>
                    <p className="text-gray-600 text-sm">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB • Uploaded successfully
                    </p>
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Guidelines Section */}
          <Card className="bg-white border-gray-200 shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Award className="text-blue-600 mr-3" size={24} />
              <h2 className="text-gray-900 text-xl font-semibold">Resume Guidelines</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <p className="text-gray-800 mb-1 font-medium">Professional Format</p>
                  <p className="text-gray-600 text-sm">Use standard sections with clear headings and consistent formatting</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <p className="text-gray-800 mb-1 font-medium">Technical Skills</p>
                  <p className="text-gray-600 text-sm">List programming languages, tools, and technical competencies</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <p className="text-gray-800 mb-1 font-medium">Academic Background</p>
                  <p className="text-gray-600 text-sm">Include degree, institution, CGPA, and expected graduation</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <p className="text-gray-800 mb-1 font-medium">Project Experience</p>
                  <p className="text-gray-600 text-sm">Showcase relevant academic and personal projects with details</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start">
                <Target className="text-blue-600 mr-3 mt-0.5 flex-shrink-0" size={16} />
                <div>
                  <p className="text-blue-800 text-sm font-medium mb-1">AI-Powered Analysis</p>
                  <p className="text-blue-700 text-sm">
                    Our system extracts key information to match you with internships from 
                    government organizations, PSUs, and approved private sector partners.
                  </p>
                </div>
              </div>
            </div>

            {/* Background image */}
            <div className="mt-6 relative">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1569653402334-2e98fbaa80ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzdHVkZW50cyUyMGxlYXJuaW5nJTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzU4NTIyMTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students engaged in learning"
                className="w-full h-32 object-cover rounded-lg opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-blue-800/60 rounded-lg flex items-center justify-center">
                <p className="text-white text-sm font-medium text-center px-4">
                  Join thousands of students building successful careers
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom info */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-orange-50 rounded-full border border-orange-200">
            <Shield className="text-orange-600" size={16} />
            <span className="text-orange-800 text-sm font-medium">Your data is protected under Digital India privacy guidelines</span>
          </div>
        </div>
      </div>
    </div>
  );
}
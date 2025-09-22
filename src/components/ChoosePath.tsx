import { Upload, Edit, ArrowRight, FileText, Target, Award, Users } from 'lucide-react';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ChoosePathProps {
  profileData: { name: string; email: string };
  onPathSelect: (path: 'upload' | 'build') => void;
}

export function ChoosePath({ profileData, onPathSelect }: ChoosePathProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Tricolor header */}
      <div className="h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <Award className="text-white" size={32} />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl text-gray-900 mb-6 font-semibold">
            Hello {profileData.name}! Choose Your Path Forward
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Select the option that best suits your current situation. Our platform will guide you towards 
            the most suitable internship opportunities aligned with your career goals.
          </p>
        </div>

        {/* Path Options */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Option A: Upload Resume */}
          <Card 
            className="bg-white border-gray-200 hover:border-blue-500 transition-all duration-300 cursor-pointer group hover:shadow-xl transform hover:scale-105 p-8 relative overflow-hidden"
            onClick={() => onPathSelect('upload')}
          >
            {/* Subtle tricolor accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300 border-2 border-blue-200">
                <Upload className="text-blue-600 group-hover:text-blue-700" size={36} />
              </div>
              
              <h2 className="text-gray-900 text-2xl mb-4 group-hover:text-blue-900 transition-colors duration-300 font-semibold">
                Upload Your Resume
              </h2>
              
              <p className="text-gray-600 mb-6 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                Already have a resume prepared? Upload your document and our advanced AI system will 
                analyze your qualifications to match you with suitable internship opportunities.
              </p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center text-gray-700 justify-center">
                  <FileText size={16} className="mr-2 text-blue-600" />
                  <span className="text-sm font-medium">AI-powered document analysis</span>
                </div>
                <div className="flex items-center text-gray-700 justify-center">
                  <Target size={16} className="mr-2 text-blue-600" />
                  <span className="text-sm font-medium">Instant opportunity matching</span>
                </div>
                <div className="flex items-center text-gray-700 justify-center">
                  <Users size={16} className="mr-2 text-blue-600" />
                  <span className="text-sm font-medium">Government-approved internships</span>
                </div>
              </div>
              
              <div className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg inline-flex items-center transition-all duration-300 group-hover:shadow-lg font-medium">
                Proceed with Upload
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={18} />
              </div>
            </div>

            <div className="absolute bottom-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1660796116086-eb82087fcc80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYSUyMHlvdXRoJTIwdHJhaW5pbmclMjBza2lsbCUyMGRldmVsb3BtZW50fGVufDF8fHx8MTc1ODUyMjEyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Youth training"
                className="w-24 h-16 object-cover rounded"
              />
            </div>
          </Card>

          {/* Option B: Build Resume */}
          <Card 
            className="bg-white border-gray-200 hover:border-blue-500 transition-all duration-300 cursor-pointer group hover:shadow-xl transform hover:scale-105 p-8 relative overflow-hidden"
            onClick={() => onPathSelect('build')}
          >
            {/* Subtle tricolor accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300 border-2 border-blue-200">
                <Edit className="text-blue-600 group-hover:text-blue-700" size={36} />
              </div>
              
              <h2 className="text-gray-900 text-2xl mb-4 group-hover:text-blue-900 transition-colors duration-300 font-semibold">
                Build Your Resume
              </h2>
              
              <p className="text-gray-600 mb-6 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                Starting fresh? Our comprehensive resume builder will guide you through creating 
                a professional profile while identifying the most relevant internship opportunities.
              </p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center text-gray-700 justify-center">
                  <FileText size={16} className="mr-2 text-blue-600" />
                  <span className="text-sm font-medium">Professional template builder</span>
                </div>
                <div className="flex items-center text-gray-700 justify-center">
                  <Target size={16} className="mr-2 text-blue-600" />
                  <span className="text-sm font-medium">Skill-based recommendations</span>
                </div>
                <div className="flex items-center text-gray-700 justify-center">
                  <Users size={16} className="mr-2 text-blue-600" />
                  <span className="text-sm font-medium">Industry-standard formats</span>
                </div>
              </div>
              
              <div className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg inline-flex items-center transition-all duration-300 group-hover:shadow-lg font-medium">
                Start Building
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={18} />
              </div>
            </div>

            <div className="absolute bottom-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1646215993316-c98f642303ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwb2ZmaWNlJTIwcHJvZmVzc2lvbmFsJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1ODUyMjEyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional workspace"
                className="w-24 h-16 object-cover rounded"
              />
            </div>
          </Card>
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            You can switch between these options at any time during your journey with us
          </p>
        </div>

        {/* Government branding footer */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-50 rounded-full border border-blue-200">
            <Award className="text-blue-600" size={16} />
            <span className="text-blue-800 text-sm font-medium">Partnered with Government Skill Development Initiatives</span>
          </div>
        </div>
      </div>
    </div>
  );
}
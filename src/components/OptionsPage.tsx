import { ArrowRight, ArrowLeft, Target, Edit, Search, FileText, Users, Briefcase, Award } from 'lucide-react';
import { Card } from './ui/card';

interface OptionsPageProps {
  onOptionSelect: (option: 'create-resume' | 'find-internship') => void;
  onBack: () => void;
  translations: any;
}

export function OptionsPage({ onOptionSelect, onBack, translations }: OptionsPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Tricolor header */}
      <div className="h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <Target className="text-white" size={32} />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl text-gray-900 mb-6 font-semibold">
            {translations.choosePathTitle}
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            {translations.choosePathSubtitle}
          </p>
        </div>

        {/* Options Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Create Resume Card */}
          <Card 
            className="bg-white border-gray-200 hover:border-blue-500 transition-all duration-300 cursor-pointer group hover:shadow-xl transform hover:scale-105 p-8 relative overflow-hidden"
            onClick={() => onOptionSelect('create-resume')}
          >
            {/* Tricolor accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300 border-2 border-blue-200">
                <Edit className="text-blue-600 group-hover:text-blue-700" size={36} />
              </div>
              
              <h3 className="text-gray-900 text-2xl mb-4 group-hover:text-blue-900 transition-colors duration-300 font-semibold">
                {translations.createResume}
              </h3>
              
              <p className="text-gray-600 mb-8 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                {translations.createResumeDesc}
              </p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center text-gray-700 justify-center">
                  <FileText size={16} className="mr-2 text-blue-600" />
                  <span className="text-sm font-medium">{translations.stepByStepProcess}</span>
                </div>
                <div className="flex items-center text-gray-700 justify-center">
                  <Users size={16} className="mr-2 text-blue-600" />
                  <span className="text-sm font-medium">{translations.professionalTemplatesFeature}</span>
                </div>
              </div>
              
              <div className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg inline-flex items-center transition-all duration-300 group-hover:shadow-lg font-medium">
                {translations.startCreating}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={18} />
              </div>
            </div>
          </Card>

          {/* Find Internship Card */}
          <Card 
            className="bg-white border-gray-200 hover:border-blue-500 transition-all duration-300 cursor-pointer group hover:shadow-xl transform hover:scale-105 p-8 relative overflow-hidden"
            onClick={() => onOptionSelect('find-internship')}
          >
            {/* Tricolor accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300 border-2 border-blue-200">
                <Search className="text-blue-600 group-hover:text-blue-700" size={36} />
              </div>
              
              <h3 className="text-gray-900 text-2xl mb-4 group-hover:text-blue-900 transition-colors duration-300 font-semibold">
                {translations.findInternship}
              </h3>
              
              <p className="text-gray-600 mb-8 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                {translations.findInternshipDesc}
              </p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center text-gray-700 justify-center">
                  <Briefcase size={16} className="mr-2 text-blue-600" />
                  <span className="text-sm font-medium">{translations.personalizedMatching}</span>
                </div>
                <div className="flex items-center text-gray-700 justify-center">
                  <Award size={16} className="mr-2 text-blue-600" />
                  <span className="text-sm font-medium">{translations.governmentApproved}</span>
                </div>
              </div>
              
              <div className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg inline-flex items-center transition-all duration-300 group-hover:shadow-lg font-medium">
                {translations.exploreOpportunities}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={18} />
              </div>
            </div>
          </Card>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <button
            onClick={onBack}
            className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-6 py-3 rounded-lg font-medium transition-all duration-300 inline-flex items-center"
          >
            <ArrowLeft className="mr-2" size={18} />
            {translations.backToHome}
          </button>
        </div>
      </div>
    </div>
  );
}
import { ArrowRight, Users, Zap, Target, Award, Shield, Globe } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onContinue: () => void;
  translations: any;
}

export function LandingPage({ onContinue, translations }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Tricolor header */}
      <div className="h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="flex justify-center lg:justify-start mb-6">
              <div className="flex items-center space-x-2 px-4 py-2 bg-blue-100 rounded-full border border-blue-200">
                <Award className="text-blue-600" size={20} />
                <span className="text-blue-800 font-medium">Government Approved Platform</span>
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-gray-900 mb-6 leading-tight font-semibold">
              {translations.landingTitle}
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {translations.landingDescription}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onContinue}
                className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-xl inline-flex items-center justify-center"
              >
                {translations.continueButton}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={20} />
              </button>
              
              <div className="flex items-center justify-center lg:justify-start text-gray-600 text-sm">
                <Shield size={16} className="mr-2" />
                <span>Secure • Trusted • Government Backed</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-200/30 blur-3xl rounded-full"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1660796116086-eb82087fcc80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYSUyMHlvdXRoJTIwdHJhaW5pbmclMjBza2lsbCUyMGRldmVsb3BtZW50fGVufDF8fHx8MTc1ODUyMjEyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Indian youth training and skill development"
                className="relative w-96 h-96 object-cover rounded-2xl shadow-2xl border-4 border-white"
              />
              
              {/* Tricolor accent on image */}
              <div className="absolute bottom-4 left-4 right-4 h-2 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <Globe className="text-white" size={32} />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl text-gray-900 mb-6 font-semibold">
              {translations.featuresTitle}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              {translations.featuresSubtitle}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl">
              {/* Tricolor top accent */}
              <div className="w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full mb-6"></div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 border-2 border-blue-200">
                <Zap className="text-blue-600" size={24} />
              </div>
              <h3 className="text-gray-900 text-xl mb-4 font-semibold">{translations.professionalTemplates}</h3>
              <p className="text-gray-600 leading-relaxed">
                {translations.professionalTemplatesDesc}
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl">
              {/* Tricolor top accent */}
              <div className="w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full mb-6"></div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 border-2 border-blue-200">
                <Target className="text-blue-600" size={24} />
              </div>
              <h3 className="text-gray-900 text-xl mb-4 font-semibold">{translations.smartMatching}</h3>
              <p className="text-gray-600 leading-relaxed">
                {translations.smartMatchingDesc}
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl">
              {/* Tricolor top accent */}
              <div className="w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full mb-6"></div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 border-2 border-blue-200">
                <Users className="text-blue-600" size={24} />
              </div>
              <h3 className="text-gray-900 text-xl mb-4 font-semibold">{translations.governmentSupported}</h3>
              <p className="text-gray-600 leading-relaxed">
                {translations.governmentSupportedDesc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
          <div className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                    <Globe className="text-white" size={32} />
                  </div>
                </div>
                <h2 className="text-3xl sm:text-4xl text-gray-900 mb-6 font-semibold">
                  Why Choose InternBuzz?
                </h2>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
                  Empowering India's youth with cutting-edge technology and comprehensive career development solutions
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl">
                  {/* Tricolor top accent */}
                  <div className="w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full mb-6"></div>
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 border-2 border-blue-200">
                    <Zap className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-gray-900 text-xl mb-4 font-semibold">AI-Powered Builder</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Advanced artificial intelligence provides intelligent suggestions and professional formatting 
                    to create industry-standard resumes in minutes.
                  </p>
                </div>
                
                <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl">
                  {/* Tricolor top accent */}
                  <div className="w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full mb-6"></div>
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 border-2 border-blue-200">
                    <Target className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-gray-900 text-xl mb-4 font-semibold">Smart Matching</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Sophisticated algorithms match your profile with verified internship opportunities 
                    from government organizations and approved private sector partners.
                  </p>
                </div>
                
                <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl">
                  {/* Tricolor top accent */}
                  <div className="w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full mb-6"></div>
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 border-2 border-blue-200">
                    <Users className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-gray-900 text-xl mb-4 font-semibold">Student-Centric</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Designed specifically for Indian students with templates and opportunities 
                    aligned with national skill development and employment generation programs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-gray-600 mb-6 font-medium">Trusted by students across India</p>
              <div className="flex flex-wrap justify-center items-center space-x-8 opacity-60">
                <div className="flex items-center space-x-2 mb-4">
                  <Shield className="text-blue-600" size={20} />
                  <span className="text-gray-700 font-medium">Digital India Initiative</span>
                </div>
                <div className="flex items-center space-x-2 mb-4">
                  <Award className="text-blue-600" size={20} />
                  <span className="text-gray-700 font-medium">Skill India Certified</span>
                </div>
                <div className="flex items-center space-x-2 mb-4">
                  <Globe className="text-blue-600" size={20} />
                  <span className="text-gray-700 font-medium">National Career Network</span>
                </div>
              </div>
            </div>
          </div>

    </div>
  );
}
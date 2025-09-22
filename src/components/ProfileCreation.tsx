import { useState } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { ArrowRight, User, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProfileCreationProps {
  onContinue: (profileData: { name: string; email: string }) => void;
}

export function ProfileCreation({ onContinue }: ProfileCreationProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.email.trim()) {
      onContinue(formData);
    }
  };

  const isFormValid = formData.name.trim() && formData.email.trim();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="grid lg:grid-cols-2 min-h-screen">
        {/* Left side - Image and branding */}
        <div className="hidden lg:flex bg-gradient-to-br from-blue-600 to-blue-800 text-white items-center justify-center p-12 relative overflow-hidden">
          {/* Tricolor accent */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
          
          <div className="text-center space-y-8 relative z-10">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white/30">
              <Award className="text-white" size={48} />
            </div>
            
            <div>
              <h1 className="text-4xl mb-4 font-semibold">
                Welcome to Resumate
              </h1>
              <p className="text-blue-100 text-lg leading-relaxed max-w-md">
                Empowering India's youth with career opportunities through digital skill development and professional growth
              </p>
            </div>
            
            <div className="absolute bottom-0 right-0 opacity-20">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1569653402334-2e98fbaa80ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzdHVkZW50cyUyMGxlYXJuaW5nJTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzU4NTIyMTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students learning"
                className="w-80 h-60 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="flex items-center justify-center p-4 lg:p-12">
          <div className="w-full max-w-md">
            {/* Mobile header */}
            <div className="text-center mb-8 lg:hidden">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-blue-200">
                <User className="text-blue-600" size={36} />
              </div>
              <h1 className="text-2xl text-gray-900 mb-2 font-semibold">
                Welcome to Resumate
              </h1>
              <p className="text-gray-600">
                Let's start your journey
              </p>
            </div>

            <div className="hidden lg:block text-center mb-8">
              <h2 className="text-2xl text-gray-900 mb-2 font-semibold">
                Create Your Profile
              </h2>
              <p className="text-gray-600">
                Begin your journey to find the perfect internship
              </p>
            </div>

            {/* Profile Form */}
            <Card className="bg-white border-gray-200 shadow-lg p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label className="text-gray-700 font-medium">Full Name</Label>
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-2"
                    required
                  />
                </div>

                <div>
                  <Label className="text-gray-700 font-medium">Email Address</Label>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-2"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={!isFormValid}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 transition-all duration-300 hover:shadow-lg font-medium group"
                >
                  Continue to Next Step
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={18} />
                </Button>
              </form>
            </Card>

            <div className="text-center mt-6">
              <p className="text-gray-500 text-sm">
                Your information is secure and will be used to personalize your experience
              </p>
            </div>

            {/* Tricolor bottom accent for mobile */}
            <div className="mt-8 h-1 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full lg:hidden"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
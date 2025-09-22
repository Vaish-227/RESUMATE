import { useState } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { ArrowRight, ArrowLeft, User, GraduationCap, Brain, Briefcase, X, Plus } from 'lucide-react';

interface ResumeData {
  personal: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  education: {
    degree: string;
    institution: string;
    year: string;
    cgpa: string;
  };
  skills: string[];
  experience: Array<{
    title: string;
    company: string;
    duration: string;
    description: string;
  }>;
}

interface ResumeCreationFlowProps {
  onComplete: () => void;
  onBack: () => void;
  translations: any;
}

export function ResumeCreationFlow({ onComplete, onBack }: ResumeCreationFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [resumeData, setResumeData] = useState<ResumeData>({
    personal: { name: '', email: '', phone: '', address: '' },
    education: { degree: '', institution: '', year: '', cgpa: '' },
    skills: [],
    experience: []
  });

  const steps = [
    { number: 1, title: 'Personal Details', icon: User },
    { number: 2, title: 'Education', icon: GraduationCap },
    { number: 3, title: 'Skills', icon: Brain },
    { number: 4, title: 'Experience', icon: Briefcase },
  ];

  const progress = (currentStep / steps.length) * 100;

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  const addSkill = (skill: string) => {
    if (skill.trim() && !resumeData.skills.includes(skill.trim())) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, skill.trim()]
      }));
    }
  };

  const removeSkill = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, { title: '', company: '', duration: '', description: '' }]
    }));
  };

  const updateExperience = (index: number, field: string, value: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const removeExperience = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label className="text-gray-700 font-medium">Full Name</Label>
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={resumeData.personal.name}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    personal: { ...prev.personal, name: e.target.value }
                  }))}
                  className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-2"
                />
              </div>
              <div>
                <Label className="text-gray-700 font-medium">Email Address</Label>
                <Input
                  type="email"
                  placeholder="your.email@example.com"
                  value={resumeData.personal.email}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    personal: { ...prev.personal, email: e.target.value }
                  }))}
                  className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-2"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label className="text-gray-700 font-medium">Phone Number</Label>
                <Input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={resumeData.personal.phone}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    personal: { ...prev.personal, phone: e.target.value }
                  }))}
                  className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-2"
                />
              </div>
              <div>
                <Label className="text-gray-700 font-medium">Address</Label>
                <Input
                  type="text"
                  placeholder="City, State"
                  value={resumeData.personal.address}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    personal: { ...prev.personal, address: e.target.value }
                  }))}
                  className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-2"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label className="text-gray-700 font-medium">Degree/Course</Label>
                <Input
                  type="text"
                  placeholder="B.Tech Computer Science"
                  value={resumeData.education.degree}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    education: { ...prev.education, degree: e.target.value }
                  }))}
                  className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-2"
                />
              </div>
              <div>
                <Label className="text-gray-700 font-medium">Institution</Label>
                <Input
                  type="text"
                  placeholder="Indian Institute of Technology"
                  value={resumeData.education.institution}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    education: { ...prev.education, institution: e.target.value }
                  }))}
                  className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-2"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label className="text-gray-700 font-medium">Graduation Year</Label>
                <Input
                  type="text"
                  placeholder="2025"
                  value={resumeData.education.year}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    education: { ...prev.education, year: e.target.value }
                  }))}
                  className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-2"
                />
              </div>
              <div>
                <Label className="text-gray-700 font-medium">CGPA/Percentage</Label>
                <Input
                  type="text"
                  placeholder="8.5 CGPA or 85%"
                  value={resumeData.education.cgpa}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    education: { ...prev.education, cgpa: e.target.value }
                  }))}
                  className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-2"
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-gray-700 font-medium mb-4 block">Add Your Skills</Label>
              <div className="flex gap-2 mb-4">
                <Input
                  type="text"
                  placeholder="Type a skill and press Enter"
                  className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addSkill(e.currentTarget.value);
                      e.currentTarget.value = '';
                    }
                  }}
                />
                <Button 
                  type="button"
                  onClick={(e) => {
                    const input = e.currentTarget.parentElement?.querySelector('input') as HTMLInputElement;
                    if (input) {
                      addSkill(input.value);
                      input.value = '';
                    }
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4"
                >
                  <Plus size={16} />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.map((skill, index) => (
                  <div key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                    {skill}
                    <button
                      onClick={() => removeSkill(index)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <p className="text-gray-500 text-sm mt-2">
                Add skills like Programming Languages, Frameworks, Tools, etc.
              </p>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <Label className="text-gray-700 font-medium">Experience & Projects</Label>
              <Button 
                type="button"
                onClick={addExperience}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm"
              >
                <Plus size={16} className="mr-2" />
                Add Experience
              </Button>
            </div>
            
            {resumeData.experience.map((exp, index) => (
              <Card key={index} className="p-6 bg-gray-50 border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-gray-800 font-medium">Experience #{index + 1}</h4>
                  <Button
                    type="button"
                    onClick={() => removeExperience(index)}
                    className="text-red-600 hover:text-red-800 p-1"
                    variant="ghost"
                  >
                    <X size={16} />
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <Label className="text-gray-700 text-sm font-medium">Position/Project Title</Label>
                    <Input
                      type="text"
                      placeholder="Software Intern / Project Name"
                      value={exp.title}
                      onChange={(e) => updateExperience(index, 'title', e.target.value)}
                      className="bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-700 text-sm font-medium">Company/Organization</Label>
                    <Input
                      type="text"
                      placeholder="Company Name"
                      value={exp.company}
                      onChange={(e) => updateExperience(index, 'company', e.target.value)}
                      className="bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-1"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <Label className="text-gray-700 text-sm font-medium">Duration</Label>
                  <Input
                    type="text"
                    placeholder="Jan 2024 - Mar 2024"
                    value={exp.duration}
                    onChange={(e) => updateExperience(index, 'duration', e.target.value)}
                    className="bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-1"
                  />
                </div>
                <div>
                  <Label className="text-gray-700 text-sm font-medium">Description</Label>
                  <Textarea
                    placeholder="Describe your role, responsibilities, and achievements..."
                    value={exp.description}
                    onChange={(e) => updateExperience(index, 'description', e.target.value)}
                    className="bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 mt-1"
                    rows={3}
                  />
                </div>
              </Card>
            ))}
            
            {resumeData.experience.length === 0 && (
              <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <p className="text-gray-500">No experience added yet. Click "Add Experience" to get started.</p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Tricolor header */}
      <div className="h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl text-gray-900 mb-4 font-semibold">
            Create Your Professional Resume
          </h1>
          <p className="text-gray-600 text-lg">
            Step {currentStep} of {steps.length}: {steps[currentStep - 1].title}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className={`flex items-center ${
                    step.number <= currentStep ? 'text-blue-600' : 'text-gray-400'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center mr-2 border-2 ${
                      step.number <= currentStep
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                  <span className="text-sm font-medium hidden sm:block">{step.title}</span>
                </div>
              );
            })}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Form Content */}
        <Card className="bg-white border-gray-200 shadow-lg p-8 mb-8">
          {renderStepContent()}
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button
            onClick={handlePrevious}
            className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-6 py-3 font-medium"
          >
            <ArrowLeft className="mr-2" size={18} />
            {currentStep === 1 ? 'Back to Options' : 'Previous'}
          </Button>
          
          <Button
            onClick={handleNext}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 font-medium"
          >
            {currentStep === steps.length ? 'Build My Resume' : 'Next Step'}
            <ArrowRight className="ml-2" size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}
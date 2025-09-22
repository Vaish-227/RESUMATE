import { useState } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ArrowLeft, Search, MapPin, Building, Star, ExternalLink, X, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SearchData {
  major: string;
  skills: string[];
  interests: string[];
  location: string;
  languages: string[];
}

interface Internship {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  matchPercentage: number;
  type: string;
  duration: string;
  description: string;
}

interface InternshipSearchFlowProps {
  onComplete: () => void;
  onBack: () => void;
}

const mockInternships: Internship[] = [
  {
    id: '1',
    title: 'Software Development Intern',
    company: 'National Informatics Centre',
    logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop',
    location: 'New Delhi',
    matchPercentage: 95,
    type: 'Government',
    duration: '6 months',
    description: 'Work on digital transformation projects for government services and citizen-centric applications.'
  },
  {
    id: '2',
    title: 'Data Analytics Intern',
    company: 'Indian Space Research Organisation',
    logo: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=100&h=100&fit=crop',
    location: 'Bangalore',
    matchPercentage: 88,
    type: 'Government',
    duration: '4 months',
    description: 'Analyze satellite data and contribute to space research missions using advanced analytics tools.'
  },
  {
    id: '3',
    title: 'Web Development Intern',
    company: 'Bharat Electronics Limited',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop',
    location: 'Hyderabad',
    matchPercentage: 82,
    type: 'PSU',
    duration: '5 months',
    description: 'Develop web applications for defense and aerospace systems with cutting-edge technologies.'
  },
  {
    id: '4',
    title: 'AI Research Intern',
    company: 'Centre for Development of Advanced Computing',
    logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    location: 'Pune',
    matchPercentage: 76,
    type: 'Government',
    duration: '6 months',
    description: 'Research and develop AI solutions for national-level computational challenges and innovations.'
  },
  {
    id: '5',
    title: 'Mobile App Development Intern',
    company: 'Oil and Natural Gas Corporation',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
    location: 'Mumbai',
    matchPercentage: 71,
    type: 'PSU',
    duration: '4 months',
    description: 'Build mobile applications for field operations and energy sector management systems.'
  }
];

export function InternshipSearchFlow({ onComplete, onBack }: InternshipSearchFlowProps) {
  const [showResults, setShowResults] = useState(false);
  const [searchData, setSearchData] = useState<SearchData>({
    major: '',
    skills: [],
    interests: [],
    location: '',
    languages: []
  });

  const handleSearch = () => {
    setShowResults(true);
  };

  const addSkill = (skill: string) => {
    if (skill.trim() && !searchData.skills.includes(skill.trim())) {
      setSearchData(prev => ({
        ...prev,
        skills: [...prev.skills, skill.trim()]
      }));
    }
  };

  const removeSkill = (index: number) => {
    setSearchData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const addInterest = (interest: string) => {
    if (interest.trim() && !searchData.interests.includes(interest.trim())) {
      setSearchData(prev => ({
        ...prev,
        interests: [...prev.interests, interest.trim()]
      }));
    }
  };

  const removeInterest = (index: number) => {
    setSearchData(prev => ({
      ...prev,
      interests: prev.interests.filter((_, i) => i !== index)
    }));
  };

  const addLanguage = (language: string) => {
    if (language.trim() && !searchData.languages.includes(language.trim())) {
      setSearchData(prev => ({
        ...prev,
        languages: [...prev.languages, language.trim()]
      }));
    }
  };

  const removeLanguage = (index: number) => {
    setSearchData(prev => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index)
    }));
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
        {/* Tricolor header */}
        <div className="h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <Search className="text-white" size={32} />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl text-gray-900 mb-4 font-semibold">
              Your Top Internship Matches
            </h1>
            <p className="text-gray-600 text-lg">
              Based on your profile, here are the best opportunities for you
            </p>
          </div>

          {/* Results */}
          <div className="space-y-6 mb-8">
            {mockInternships.map((internship, index) => (
              <Card 
                key={internship.id} 
                className={`bg-white border-gray-200 hover:shadow-xl transition-all duration-300 p-6 ${
                  index === 0 ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-500/10' : ''
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Company Logo */}
                  <div className="flex-shrink-0">
                    <ImageWithFallback 
                      src={internship.logo}
                      alt={`${internship.company} logo`}
                      className="w-16 h-16 object-cover rounded-lg border-2 border-gray-200"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {internship.title}
                        </h3>
                        <div className="flex items-center gap-4 text-gray-600 mb-2">
                          <div className="flex items-center">
                            <Building size={16} className="mr-1" />
                            <span>{internship.company}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPin size={16} className="mr-1" />
                            <span>{internship.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={internship.type === 'Government' ? 'default' : 'secondary'}>
                            {internship.type}
                          </Badge>
                          <Badge variant="outline">{internship.duration}</Badge>
                        </div>
                      </div>

                      {/* Match Percentage */}
                      <div className="text-center">
                        <div className={`text-2xl font-bold mb-1 ${
                          index === 0 ? 'text-blue-600' : 'text-gray-700'
                        }`}>
                          {internship.matchPercentage}%
                        </div>
                        <div className="text-sm text-gray-500">Match</div>
                        <Progress 
                          value={internship.matchPercentage} 
                          className="w-16 h-2 mt-2"
                        />
                        {index === 0 && (
                          <div className="flex items-center mt-2 text-blue-600">
                            <Star size={14} className="mr-1 fill-current" />
                            <span className="text-xs font-medium">Best Match</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-4">
                      {internship.description}
                    </p>

                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 font-medium"
                    >
                      Apply Now
                      <ExternalLink className="ml-2" size={16} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setShowResults(false)}
              className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-6 py-3 font-medium"
            >
              <ArrowLeft className="mr-2" size={18} />
              Refine Search
            </Button>
            <Button
              onClick={onComplete}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 font-medium"
            >
              View All Opportunities
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Tricolor header */}
      <div className="h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <Search className="text-white" size={32} />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl text-gray-900 mb-4 font-semibold">
            Find Your Perfect Internship
          </h1>
          <p className="text-gray-600 text-lg">
            Tell us about your background and preferences to get personalized recommendations
          </p>
        </div>

        {/* Form */}
        <Card className="bg-white border-gray-200 shadow-lg p-8 mb-8">
          <div className="space-y-8">
            {/* Major */}
            <div>
              <Label className="text-gray-700 font-medium">Major/Field of Study</Label>
              <Select onValueChange={(value) => setSearchData(prev => ({ ...prev, major: value }))}>
                <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500 mt-2">
                  <SelectValue placeholder="Select your major" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="computer-science">Computer Science & Engineering</SelectItem>
                  <SelectItem value="information-technology">Information Technology</SelectItem>
                  <SelectItem value="electronics">Electronics & Communication</SelectItem>
                  <SelectItem value="mechanical">Mechanical Engineering</SelectItem>
                  <SelectItem value="civil">Civil Engineering</SelectItem>
                  <SelectItem value="electrical">Electrical Engineering</SelectItem>
                  <SelectItem value="biotechnology">Biotechnology</SelectItem>
                  <SelectItem value="business">Business Administration</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Skills */}
            <div>
              <Label className="text-gray-700 font-medium mb-4 block">Technical Skills</Label>
              <div className="flex gap-2 mb-4">
                <Input
                  type="text"
                  placeholder="Add a skill and press Enter"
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
                {searchData.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                    {skill}
                    <button
                      onClick={() => removeSkill(index)}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      <X size={12} />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div>
              <Label className="text-gray-700 font-medium mb-4 block">Areas of Interest</Label>
              <div className="flex gap-2 mb-4">
                <Input
                  type="text"
                  placeholder="Add an interest and press Enter"
                  className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addInterest(e.currentTarget.value);
                      e.currentTarget.value = '';
                    }
                  }}
                />
                <Button 
                  type="button"
                  onClick={(e) => {
                    const input = e.currentTarget.parentElement?.querySelector('input') as HTMLInputElement;
                    if (input) {
                      addInterest(input.value);
                      input.value = '';
                    }
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4"
                >
                  <Plus size={16} />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {searchData.interests.map((interest, index) => (
                  <Badge key={index} variant="secondary" className="bg-green-100 text-green-800">
                    {interest}
                    <button
                      onClick={() => removeInterest(index)}
                      className="ml-2 text-green-600 hover:text-green-800"
                    >
                      <X size={12} />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            {/* Location and Languages */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label className="text-gray-700 font-medium">Preferred Location</Label>
                <Select onValueChange={(value) => setSearchData(prev => ({ ...prev, location: value }))}>
                  <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500 mt-2">
                    <SelectValue placeholder="Select preferred location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="delhi">New Delhi</SelectItem>
                    <SelectItem value="mumbai">Mumbai</SelectItem>
                    <SelectItem value="bangalore">Bangalore</SelectItem>
                    <SelectItem value="hyderabad">Hyderabad</SelectItem>
                    <SelectItem value="chennai">Chennai</SelectItem>
                    <SelectItem value="pune">Pune</SelectItem>
                    <SelectItem value="kolkata">Kolkata</SelectItem>
                    <SelectItem value="ahmedabad">Ahmedabad</SelectItem>
                    <SelectItem value="anywhere">Open to any location</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-gray-700 font-medium mb-4 block">Languages</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    type="text"
                    placeholder="Add language"
                    className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        addLanguage(e.currentTarget.value);
                        e.currentTarget.value = '';
                      }
                    }}
                  />
                  <Button 
                    type="button"
                    onClick={(e) => {
                      const input = e.currentTarget.parentElement?.querySelector('input') as HTMLInputElement;
                      if (input) {
                        addLanguage(input.value);
                        input.value = '';
                      }
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4"
                  >
                    <Plus size={16} />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {searchData.languages.map((language, index) => (
                    <Badge key={index} variant="secondary" className="bg-orange-100 text-orange-800">
                      {language}
                      <button
                        onClick={() => removeLanguage(index)}
                        className="ml-2 text-orange-600 hover:text-orange-800"
                      >
                        <X size={12} />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex justify-between">
          <Button
            onClick={onBack}
            className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-6 py-3 font-medium"
          >
            <ArrowLeft className="mr-2" size={18} />
            Back to Options
          </Button>
          
          <Button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 font-medium"
          >
            <Search className="mr-2" size={18} />
            Find Internships
          </Button>
        </div>
      </div>
    </div>
  );
}
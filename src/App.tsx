import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { LandingPage } from './components/LandingPage';
import { OptionsPage } from './components/OptionsPage';
import { ResumeCreationFlow } from './components/ResumeCreationFlow';
import { InternshipSearchFlow } from './components/InternshipSearchFlow';
import { ResumeBuilder } from './components/ResumeBuilder';
import { InternshipRecommendations } from './components/InternshipRecommendations';
import { AboutPage } from './components/AboutPage';
import { Language, translations } from './utils/translations';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showOptionsCards, setShowOptionsCards] = useState(false);
  const [language, setLanguage] = useState<Language>('en');

  const handleContinue = () => {
    setCurrentPage('options');
  };

  const handleOptionSelect = (option: 'create-resume' | 'find-internship') => {
    setCurrentPage(option);
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setShowOptionsCards(false);
  };

  const handleBackToOptions = () => {
    setCurrentPage('options');
  };

  const handleResumeComplete = () => {
    setCurrentPage('resume-builder');
  };

  const handleInternshipSearchComplete = () => {
    setCurrentPage('internships');
  };

  // Navigation handler
  const handleNavigation = (page: string) => {
    setShowOptionsCards(false);
    
    if (page === 'home') {
      setCurrentPage('home');
    } else if (page === 'resume-builder') {
      // Direct navigation to resume creation flow
      setCurrentPage('create-resume');
    } else if (page === 'internships') {
      // Direct navigation to internship search flow
      setCurrentPage('find-internship');
    } else {
      setCurrentPage(page);
    }
  };

  const t = translations[language];

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onContinue={handleContinue} translations={t} />;
      case 'options':
        return <OptionsPage onOptionSelect={handleOptionSelect} onBack={handleBackToHome} translations={t} />;
      case 'create-resume':
        return <ResumeCreationFlow onComplete={handleResumeComplete} onBack={handleBackToOptions} translations={t} />;
      case 'find-internship':
        return <InternshipSearchFlow onComplete={handleInternshipSearchComplete} onBack={handleBackToOptions} translations={t} />;
      case 'resume-builder':
        return <ResumeBuilder onSubmit={() => {}} translations={t} />;
      case 'internships':
        return <InternshipRecommendations translations={t} />;
      case 'about':
        return <AboutPage translations={t} />;
      default:
        return <LandingPage onContinue={handleContinue} translations={t} />;
    }
  };

  // Show navigation only for certain pages
  const showNavigation = !['create-resume', 'find-internship', 'options'].includes(currentPage);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {showNavigation && (
        <Navigation 
          currentPage={currentPage} 
          onPageChange={handleNavigation}
          language={language}
          onLanguageChange={setLanguage}
          translations={t}
        />
      )}
      <main>{renderCurrentPage()}</main>
    </div>
  );
}
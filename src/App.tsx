import { useState } from 'react';
import Navigation from './components/Navigation';
import Question1_1 from './pages/Section1/Question1.1';
import Question1_2 from './pages/Section1/Question1.2';
import Question1_3 from './pages/Section1/Question1.3';
import Question2_1 from './pages/Section2/Question2.1';
import Question3_1 from './pages/Section3/Question3.1';
import Question4_1 from './pages/Section4/Question4.1';

function App() {
  const [currentSection, setCurrentSection] = useState('Section1');
  const [currentQuestion, setCurrentQuestion] = useState('Question1.1');

  const handleNavigate = (section: string, question: string) => {
    setCurrentSection(section);
    setCurrentQuestion(question);
  };

  const renderCurrentQuestion = () => {
    switch (currentQuestion) {
      case 'Question1.1':
        return <Question1_1 />;
      case 'Question1.2':
        return <Question1_2 />;
      case 'Question1.3':
        return <Question1_3 />;
      case 'Question2.1':
        return <Question2_1 />;
      case 'Question3.1':
        return <Question3_1 />;
      case 'Question4.1':
        return <Question4_1 />;
      default:
        return <Question1_1 />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        currentSection={currentSection} 
        currentQuestion={currentQuestion} 
        onNavigate={handleNavigate} 
      />
      <main className="container mx-auto px-4 py-8">
        {renderCurrentQuestion()}
      </main>
    </div>
  );
}

export default App; 
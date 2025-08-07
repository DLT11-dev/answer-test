

interface NavigationProps {
  currentSection: string;
  currentQuestion: string;
  onNavigate: (section: string, question: string) => void;
}

const sections = {
  Section1: {
    title: 'React Hooks & State',
    questions: {
      'Question1.1': 'useState vs useRef',
      'Question1.2': 'Fix UserList Component',
      'Question1.3': 'useToggle Custom Hook'
    }
  },
  Section2: {
    title: 'State Management & Effects',
    questions: {
      'Question2.1': 'UserProfile Component'
    }
  },
  Section3: {
    title: 'Component Design & Props',
    questions: {
      'Question3.1': 'Modal Component'
    }
  },
  Section4: {
    title: 'Code Review',
    questions: {
      'Question4.1': 'ProductList Review'
    }
  }
};

function Navigation({ currentSection, currentQuestion, onNavigate }: NavigationProps) {
  return (
    <nav className="bg-white shadow-lg border-b">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap">
          {Object.entries(sections).map(([sectionKey, section]) => (
            <div key={sectionKey} className="w-full md:w-auto">
              <div className="px-4 py-3">
                <h2 className={`text-lg font-semibold mb-2 ${
                  currentSection === sectionKey ? 'text-blue-600' : 'text-gray-700'
                }`}>
                  {section.title}
                </h2>
                <div className="space-y-1">
                  {Object.entries(section.questions).map(([questionKey, questionTitle]) => (
                    <button
                      key={questionKey}
                      onClick={() => onNavigate(sectionKey, questionKey)}
                      className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                        currentSection === sectionKey && currentQuestion === questionKey
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      {questionTitle}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navigation; 
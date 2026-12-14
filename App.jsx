import React, { useState } from 'react';
import ATSMeter from './components/ATSMeter';
import ResumeChatbot from './components/ResumeChatbot';

function App() {
  const [resumeData, setResumeData] = useState({
    contactInfo: {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '123-456-7890'
    },
    summary: 'Experienced software developer with a passion for creating efficient solutions.',
    workExperience: [
      {
        title: 'Senior Developer',
        company: 'Tech Corp',
        duration: '2020-Present',
        description: 'Led development of key features and mentored junior developers.'
      },
      {
        title: 'Developer',
        company: 'StartUp Inc',
        duration: '2018-2020',
        description: 'Developed and maintained web applications.'
      }
    ],
    education: [
      {
        degree: 'Bachelor of Science',
        field: 'Computer Science',
        school: 'University of Technology',
        year: '2018'
      }
    ],
    skills: [
      'JavaScript',
      'React',
      'Node.js',
      'Python',
      'SQL',
      'Git',
      'AWS'
    ],
    projects: [
      {
        name: 'E-commerce Platform',
        description: 'Built a full-stack e-commerce solution.'
      }
    ]
  });

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">AI Resume Builder</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <ATSMeter resumeData={resumeData} />
          </div>
          <div>
            <ResumeChatbot resumeData={resumeData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App; 
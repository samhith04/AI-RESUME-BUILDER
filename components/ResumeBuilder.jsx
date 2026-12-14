import React, { useState, useRef } from 'react';
import ResumeForm from './ResumeForm';
import ResumePreview from './ResumePreview';
import TemplateSelector from './TemplateSelector';
import LanguageSelector from './LanguageSelector';
import PDFExport from './PDFExport';
import ATSMeter from './ATSMeter';

const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState({
    contactInfo: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '(123) 456-7890',
      location: 'New York, NY',
      linkedin: 'https://linkedin.com/in/johndoe',
      profileImage: ''
    },
    summary: 'Experienced software developer with a passion for creating efficient and scalable solutions. Skilled in full-stack development and cloud technologies.',
    workExperience: [
      {
        title: 'Senior Software Engineer',
        company: 'Tech Solutions Inc.',
        description: 'Led development of cloud-based applications using React and Node.js. Implemented CI/CD pipelines and improved application performance by 40%.'
      },
      {
        title: 'Software Developer',
        company: 'Digital Innovations',
        description: 'Developed and maintained web applications using modern JavaScript frameworks. Collaborated with cross-functional teams to deliver high-quality software.'
      }
    ],
    education: [
      {
        degree: 'Bachelor of Science in Computer Science',
        institution: 'University of Technology',
        startDate: '2015',
        endDate: '2019'
      }
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker'],
    certifications: [
      {
        name: 'AWS Certified Developer',
        organization: 'Amazon Web Services',
        date: '2022'
      }
    ],
    projects: [
      {
        name: 'E-commerce Platform',
        description: 'Built a full-stack e-commerce platform with React, Node.js, and MongoDB. Implemented payment processing and inventory management.'
      }
    ],
    interests: ['Open Source', 'Cloud Computing', 'AI/ML', 'Hiking']
  });

  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const resumeRef = useRef(null);

  const handleFormChange = (section, value) => {
    setResumeData(prevData => ({
      ...prevData,
      [section]: value
    }));
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Form Section */}
      <div className="w-1/2 p-6 overflow-y-auto">
        <div className="mb-6">
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onTemplateChange={setSelectedTemplate}
          />
          <LanguageSelector
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
          />
        </div>
        <ResumeForm 
          resumeData={resumeData} 
          onFormChange={handleFormChange} 
        />
      </div>

      {/* Preview Section */}
      <div className="w-1/2 p-6 bg-white shadow-lg overflow-y-auto">
        <div ref={resumeRef}>
          <ResumePreview 
            resumeData={resumeData}
            template={selectedTemplate}
            language={selectedLanguage}
          />
        </div>
        <div className="mt-6">
          <PDFExport resumeRef={resumeRef} />
        </div>
        <div className="mt-6">
          <ATSMeter resumeData={resumeData} />
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder; 
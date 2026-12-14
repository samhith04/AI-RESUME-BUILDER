import React from 'react';

const ResumeForm = ({ resumeData, onFormChange }) => {
  const handleInputChange = (section, field, value) => {
    if (section === 'contactInfo') {
      onFormChange(section, {
        ...resumeData.contactInfo,
        [field]: value
      });
    } else {
      onFormChange(section, value);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleInputChange('contactInfo', 'profileImage', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Resume Builder</h2>
      
      {/* Contact Information */}
      <section className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Contact Information</h3>
        <div className="space-y-3">
          {/* Profile Image Upload */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Profile Image</label>
            <input
              type="file"
              accept=".jpg,.jpeg,.png"
              onChange={handleImageUpload}
              className="w-full p-2 border rounded"
            />
            <p className="text-xs text-gray-500 mt-1">Accepted formats: JPG, PNG</p>
          </div>
          <input
            type="text"
            placeholder="Full Name"
            value={resumeData.contactInfo.name}
            onChange={(e) => handleInputChange('contactInfo', 'name', e.target.value)}
            className="w-full p-2 border rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={resumeData.contactInfo.email}
            onChange={(e) => handleInputChange('contactInfo', 'email', e.target.value)}
            className="w-full p-2 border rounded"
          />
          <input
            type="tel"
            placeholder="Phone"
            value={resumeData.contactInfo.phone}
            onChange={(e) => handleInputChange('contactInfo', 'phone', e.target.value)}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Location"
            value={resumeData.contactInfo.location}
            onChange={(e) => handleInputChange('contactInfo', 'location', e.target.value)}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            placeholder="LinkedIn URL"
            value={resumeData.contactInfo.linkedin}
            onChange={(e) => handleInputChange('contactInfo', 'linkedin', e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>
      </section>

      {/* Professional Summary */}
      <section className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Professional Summary</h3>
        <textarea
          value={resumeData.summary}
          onChange={(e) => handleInputChange('summary', null, e.target.value)}
          placeholder="Write a compelling summary of your professional background..."
          className="w-full p-2 border rounded h-32"
        />
      </section>

      {/* Work Experience */}
      <section className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Work Experience</h3>
        {resumeData.workExperience.map((exp, index) => (
          <div key={index} className="mb-4 p-3 border rounded">
            <input
              type="text"
              placeholder="Job Title"
              value={exp.title}
              onChange={(e) => {
                const newExp = [...resumeData.workExperience];
                newExp[index] = { ...newExp[index], title: e.target.value };
                handleInputChange('workExperience', null, newExp);
              }}
              className="w-full p-2 border rounded mb-2"
            />
            <input
              type="text"
              placeholder="Company"
              value={exp.company}
              onChange={(e) => {
                const newExp = [...resumeData.workExperience];
                newExp[index] = { ...newExp[index], company: e.target.value };
                handleInputChange('workExperience', null, newExp);
              }}
              className="w-full p-2 border rounded mb-2"
            />
            <textarea
              placeholder="Job Description"
              value={exp.description}
              onChange={(e) => {
                const newExp = [...resumeData.workExperience];
                newExp[index] = { ...newExp[index], description: e.target.value };
                handleInputChange('workExperience', null, newExp);
              }}
              className="w-full p-2 border rounded h-24"
            />
          </div>
        ))}
        <button
          onClick={() => {
            const newExp = [...resumeData.workExperience, { title: '', company: '', description: '' }];
            handleInputChange('workExperience', null, newExp);
          }}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add Experience
        </button>
      </section>

      {/* Education */}
      <section className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Education</h3>
        {resumeData.education.map((edu, index) => (
          <div key={index} className="mb-4 p-3 border rounded">
            <input
              type="text"
              placeholder="Degree/Course"
              value={edu.degree}
              onChange={(e) => {
                const newEdu = [...resumeData.education];
                newEdu[index] = { ...newEdu[index], degree: e.target.value };
                handleInputChange('education', null, newEdu);
              }}
              className="w-full p-2 border rounded mb-2"
            />
            <input
              type="text"
              placeholder="Institution"
              value={edu.institution}
              onChange={(e) => {
                const newEdu = [...resumeData.education];
                newEdu[index] = { ...newEdu[index], institution: e.target.value };
                handleInputChange('education', null, newEdu);
              }}
              className="w-full p-2 border rounded mb-2"
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Start Date"
                value={edu.startDate}
                onChange={(e) => {
                  const newEdu = [...resumeData.education];
                  newEdu[index] = { ...newEdu[index], startDate: e.target.value };
                  handleInputChange('education', null, newEdu);
                }}
                className="w-1/2 p-2 border rounded"
              />
              <input
                type="text"
                placeholder="End Date"
                value={edu.endDate}
                onChange={(e) => {
                  const newEdu = [...resumeData.education];
                  newEdu[index] = { ...newEdu[index], endDate: e.target.value };
                  handleInputChange('education', null, newEdu);
                }}
                className="w-1/2 p-2 border rounded"
              />
            </div>
          </div>
        ))}
        <button
          onClick={() => {
            const newEdu = [...resumeData.education, { degree: '', institution: '', startDate: '', endDate: '' }];
            handleInputChange('education', null, newEdu);
          }}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add Education
        </button>
      </section>

      {/* Certifications */}
      <section className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Certifications</h3>
        {resumeData.certifications.map((cert, index) => (
          <div key={index} className="mb-4 p-3 border rounded">
            <input
              type="text"
              placeholder="Certification Name"
              value={cert.name}
              onChange={(e) => {
                const newCert = [...resumeData.certifications];
                newCert[index] = { ...newCert[index], name: e.target.value };
                handleInputChange('certifications', null, newCert);
              }}
              className="w-full p-2 border rounded mb-2"
            />
            <input
              type="text"
              placeholder="Issuing Organization"
              value={cert.organization}
              onChange={(e) => {
                const newCert = [...resumeData.certifications];
                newCert[index] = { ...newCert[index], organization: e.target.value };
                handleInputChange('certifications', null, newCert);
              }}
              className="w-full p-2 border rounded mb-2"
            />
            <input
              type="text"
              placeholder="Date Earned"
              value={cert.date}
              onChange={(e) => {
                const newCert = [...resumeData.certifications];
                newCert[index] = { ...newCert[index], date: e.target.value };
                handleInputChange('certifications', null, newCert);
              }}
              className="w-full p-2 border rounded"
            />
          </div>
        ))}
        <button
          onClick={() => {
            const newCert = [...resumeData.certifications, { name: '', organization: '', date: '' }];
            handleInputChange('certifications', null, newCert);
          }}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add Certification
        </button>
      </section>

      {/* Projects */}
      <section className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Projects</h3>
        {resumeData.projects.map((project, index) => (
          <div key={index} className="mb-4 p-3 border rounded">
            <input
              type="text"
              placeholder="Project Name"
              value={project.name}
              onChange={(e) => {
                const newProject = [...resumeData.projects];
                newProject[index] = { ...newProject[index], name: e.target.value };
                handleInputChange('projects', null, newProject);
              }}
              className="w-full p-2 border rounded mb-2"
            />
            <textarea
              placeholder="Project Description"
              value={project.description}
              onChange={(e) => {
                const newProject = [...resumeData.projects];
                newProject[index] = { ...newProject[index], description: e.target.value };
                handleInputChange('projects', null, newProject);
              }}
              className="w-full p-2 border rounded h-24"
            />
          </div>
        ))}
        <button
          onClick={() => {
            const newProject = [...resumeData.projects, { name: '', description: '' }];
            handleInputChange('projects', null, newProject);
          }}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add Project
        </button>
      </section>

      {/* Skills */}
      <section className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Skills</h3>
        <div className="flex flex-wrap gap-2">
          {resumeData.skills.map((skill, index) => (
            <div key={index} className="flex items-center bg-gray-100 px-3 py-1 rounded">
              <span>{skill}</span>
              <button
                onClick={() => {
                  const newSkills = resumeData.skills.filter((_, i) => i !== index);
                  handleInputChange('skills', null, newSkills);
                }}
                className="ml-2 text-red-500 hover:text-red-700"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <input
            type="text"
            placeholder="Add a skill"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                handleInputChange('skills', null, [...resumeData.skills, e.target.value.trim()]);
                e.target.value = '';
              }
            }}
            className="w-full p-2 border rounded"
          />
        </div>
      </section>

      {/* Interests */}
      <section className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Interests</h3>
        <div className="flex flex-wrap gap-2">
          {resumeData.interests.map((interest, index) => (
            <div key={index} className="flex items-center bg-gray-100 px-3 py-1 rounded">
              <span>{interest}</span>
              <button
                onClick={() => {
                  const newInterests = resumeData.interests.filter((_, i) => i !== index);
                  handleInputChange('interests', null, newInterests);
                }}
                className="ml-2 text-red-500 hover:text-red-700"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <input
            type="text"
            placeholder="Add an interest"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                handleInputChange('interests', null, [...resumeData.interests, e.target.value.trim()]);
                e.target.value = '';
              }
            }}
            className="w-full p-2 border rounded"
          />
        </div>
      </section>
    </div>
  );
};

export default ResumeForm; 
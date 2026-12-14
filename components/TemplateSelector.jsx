import React from 'react';

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and professional design with modern typography',
    className: 'bg-white'
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional layout with elegant styling',
    className: 'bg-gray-50'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Unique design with creative elements',
    className: 'bg-blue-50'
  }
];

const TemplateSelector = ({ selectedTemplate, onTemplateChange }) => {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-3">Choose Template</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`p-4 rounded-lg border cursor-pointer transition-all ${
              selectedTemplate === template.id
                ? 'border-blue-500 shadow-lg'
                : 'border-gray-200 hover:border-blue-300'
            }`}
            onClick={() => onTemplateChange(template.id)}
          >
            <div className={`h-32 ${template.className} rounded mb-2`}></div>
            <h4 className="font-semibold">{template.name}</h4>
            <p className="text-sm text-gray-600">{template.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector; 
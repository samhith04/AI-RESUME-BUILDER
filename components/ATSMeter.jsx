import React, { useEffect, useState, useCallback, useMemo } from 'react';

const ATSMeter = ({ resumeData }) => {
  const [score, setScore] = useState(0);
  const [suggestions, setSuggestions] = useState([]);
  const [detailedScores, setDetailedScores] = useState({
    keywords: 0,
    formatting: 0,
    content: 0,
    structure: 0
  });

  // ATS scoring criteria
  const criteria = useMemo(() => ({
    keywords: {
      weight: 0.3,
      check: (data) => {
        const keywords = [
          'experience', 'skills', 'education', 'certification', 'project', 'achievement',
          'developed', 'implemented', 'managed', 'created', 'led', 'improved',
          'increased', 'decreased', 'optimized', 'designed', 'built', 'maintained'
        ];
        const content = JSON.stringify(data).toLowerCase();
        return keywords.filter(keyword => content.includes(keyword)).length / keywords.length;
      }
    },
    formatting: {
      weight: 0.2,
      check: (data) => {
        let score = 0;
        if (data.contactInfo.name) score += 0.2;
        if (data.contactInfo.email) score += 0.2;
        if (data.contactInfo.phone) score += 0.2;
        if (data.summary) score += 0.2;
        if (data.workExperience.length > 0) score += 0.2;
        return score;
      }
    },
    content: {
      weight: 0.3,
      check: (data) => {
        let score = 0;
        if (data.workExperience.length >= 2) score += 0.3;
        if (data.education.length > 0) score += 0.2;
        if (data.skills.length >= 5) score += 0.3;
        if (data.projects.length > 0) score += 0.2;
        return score;
      }
    },
    structure: {
      weight: 0.2,
      check: (data) => {
        let score = 0;
        const sections = ['summary', 'workExperience', 'education', 'skills', 'projects'];
        sections.forEach(section => {
          if (data[section] && (Array.isArray(data[section]) ? data[section].length > 0 : data[section].length > 0)) {
            score += 0.2;
          }
        });
        return score;
      }
    }
  }), []); // Empty dependency array since criteria never changes

  // Calculate ATS score
  const calculateScore = useCallback((data) => {
    let totalScore = 0;
    const detailedScores = {};
    
    Object.entries(criteria).forEach(([key, criterion]) => {
      const sectionScore = criterion.check(data) * criterion.weight;
      totalScore += sectionScore;
      detailedScores[key] = Math.round(criterion.check(data) * 100);
    });

    return {
      total: Math.round(totalScore * 100),
      detailed: detailedScores
    };
  }, [criteria]);

  // Get suggestions based on score
  const getSuggestions = useCallback((score) => {
    const suggestions = [];
    
    if (score < 60) {
      suggestions.push(
        'Add more relevant keywords to your resume',
        'Include more detailed work experience',
        'Add more skills and certifications',
        'Ensure all sections are properly filled out'
      );
    } else if (score < 80) {
      suggestions.push(
        'Consider adding more industry-specific keywords',
        'Expand your work experience descriptions',
        'Add more quantifiable achievements'
      );
    } else {
      suggestions.push(
        'Your resume is well-optimized for ATS',
        'Consider adding more industry-specific certifications',
        'Keep your resume updated with new skills and experiences'
      );
    }

    return suggestions;
  }, []);

  // Update scores whenever resumeData changes
  useEffect(() => {
    const { total, detailed } = calculateScore(resumeData);
    setScore(total);
    setDetailedScores(detailed);
    setSuggestions(getSuggestions(total));
  }, [resumeData, calculateScore, getSuggestions]);

  // Get color based on score
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-semibold mb-4">ATS Compatibility Score</h3>
      
      {/* Score Display */}
      <div className="mb-6">
        <div className="flex items-center justify-center">
          <div className={`text-4xl font-bold ${getScoreColor(score)}`}>
            {score}%
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
          <div
            className={`h-2.5 rounded-full ${
              score >= 80 ? 'bg-green-600' : score >= 60 ? 'bg-yellow-600' : 'bg-red-600'
            }`}
            style={{ width: `${score}%` }}
          ></div>
        </div>
      </div>

      {/* Suggestions */}
      <div className="mt-6">
        <h4 className="font-semibold mb-2">Suggestions for Improvement:</h4>
        <ul className="list-disc list-inside space-y-2">
          {suggestions.map((suggestion, index) => (
            <li key={index} className="text-gray-700">{suggestion}</li>
          ))}
        </ul>
      </div>

      {/* Detailed Analysis */}
      <div className="mt-6">
        <h4 className="font-semibold mb-2">Detailed Analysis:</h4>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Keywords</span>
            <span className={getScoreColor(detailedScores.keywords)}>
              {detailedScores.keywords}%
            </span>
          </div>
          <div className="flex justify-between">
            <span>Formatting</span>
            <span className={getScoreColor(detailedScores.formatting)}>
              {detailedScores.formatting}%
            </span>
          </div>
          <div className="flex justify-between">
            <span>Content</span>
            <span className={getScoreColor(detailedScores.content)}>
              {detailedScores.content}%
            </span>
          </div>
          <div className="flex justify-between">
            <span>Structure</span>
            <span className={getScoreColor(detailedScores.structure)}>
              {detailedScores.structure}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ATSMeter; 
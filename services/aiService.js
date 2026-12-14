import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Only for development
});

export const generateAIResponse = async (message, resumeData) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: `You are an expert resume writer and career advisor. Analyze the resume data and provide specific, actionable advice. 
          Current resume data: ${JSON.stringify(resumeData, null, 2)}`
        },
        {
          role: "user",
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating AI response:', error);
    throw error;
  }
};

export const generateSummary = async (resumeData) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "You are an expert resume writer. Create a compelling professional summary based on the provided resume data."
        },
        {
          role: "user",
          content: `Generate a professional summary for this resume: ${JSON.stringify(resumeData, null, 2)}`
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating summary:', error);
    throw error;
  }
};

export const generateKeywords = async (resumeData) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "You are an ATS expert. Suggest relevant keywords based on the resume and current industry trends."
        },
        {
          role: "user",
          content: `Suggest relevant keywords for this resume: ${JSON.stringify(resumeData, null, 2)}`
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating keywords:', error);
    throw error;
  }
}; 
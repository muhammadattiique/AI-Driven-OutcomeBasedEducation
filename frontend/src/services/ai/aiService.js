import { API_CONFIG, aiApiClient } from '@/services/api/httpClient';
import { mockAIService } from '@/mock/services/mockAIService';

/**
 * AI Service (FastAPI + LangChain + NLP Ready)
 * Connects to VITE_AI_API_BASE_URL when VITE_USE_MOCK_DATA=false.
 */
export const aiService = {
  parseSyllabus(file) {
    if (API_CONFIG.USE_MOCK_DATA) return mockAIService.parseSyllabus(file);
    const formData = new FormData();
    formData.append('file', file);
    return aiApiClient.post('/v1/nlp/parse-syllabus', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  generateQuestions(params) {
    return API_CONFIG.USE_MOCK_DATA ? mockAIService.generateQuestions(params) : aiApiClient.post('/v1/generate/questions', params);
  },

  generateRubric(params) {
    return API_CONFIG.USE_MOCK_DATA ? mockAIService.generateRubric(params) : aiApiClient.post('/v1/generate/rubric', params);
  },

  askChatbot(payload) {
    return API_CONFIG.USE_MOCK_DATA ? mockAIService.askChatbot(payload) : aiApiClient.post('/v1/rag/chat', payload);
  },
};

import { Request, Response } from 'express';

// Mock AI responses for now - will be replaced with actual OpenAI/Anthropic integration
const mockAIResponses = {
  en: {
    'divorce': 'Divorce proceedings in India are governed by various personal laws. The process typically involves filing a petition, serving notice, and court proceedings. For specific advice, please consult a qualified family lawyer.',
    'property': 'Property registration involves preparing documents, paying stamp duty and registration fees, and submitting to the sub-registrar. The process varies by state and property type.',
    'default': 'I understand you have a legal question. While I can provide general information, please consult a qualified lawyer for specific legal advice tailored to your situation.'
  },
  hi: {
    'divorce': 'भारत में तलाक की कार्यवाही विभिन्न व्यक्तिगत कानूनों द्वारा शासित है। प्रक्रिया में आमतौर पर अर्जी दायर करना, नोटिस देना और अदालती कार्यवाही शामिल होती है। विशिष्ट सलाह के लिए, कृपया एक योग्य पारिवारिक वकील से सलाह लें।',
    'property': 'संपत्ति पंजीकरण में दस्तावेज तैयार करना, स्टाम्प शुल्क और पंजीकरण शुल्क का भुगतान करना और उप-पंजीयक को जमा करना शामिल है। प्रक्रिया राज्य और संपत्ति के प्रकार के अनुसार भिन्न होती है।',
    'default': 'मैं समझता हूं कि आपके पास एक कानूनी प्रश्न है। जबकि मैं सामान्य जानकारी प्रदान कर सकता हूं, अपनी स्थिति के अनुकूल विशिष्ट कानूनी सलाह के लिए कृपया एक योग्य वकील से सलाह लें।'
  }
};

const legalDisclaimer = {
  en: '⚠️ Legal Disclaimer: This is not professional legal advice. Please consult a qualified lawyer for specific legal matters.',
  hi: '⚠️ कानूनी अस्वीकरण: यह व्यावसायिक कानूनी सलाह नहीं है। विशिष्ट कानूनी मामलों के लिए कृपया एक योग्य वकील से सलाह लें।'
};

export const chatController = {
  // Send a text message and get AI response
  sendMessage: async (req: Request, res: Response) => {
    try {
      const { message, language = 'en', conversationId } = req.body;
      
      if (!message) {
        return res.status(400).json({
          success: false,
          message: 'Message is required'
        });
      }

      // Mock AI processing delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Determine response based on keywords
      let response = mockAIResponses[language as 'en' | 'hi']?.default || mockAIResponses.en.default;
      
      const messageLower = message.toLowerCase();
      if (messageLower.includes('divorce') || messageLower.includes('तलाक')) {
        response = mockAIResponses[language as 'en' | 'hi']?.divorce || mockAIResponses.en.divorce;
      } else if (messageLower.includes('property') || messageLower.includes('संपत्ति')) {
        response = mockAIResponses[language as 'en' | 'hi']?.property || mockAIResponses.en.property;
      }

      // Add disclaimer
      const fullResponse = `${response}\n\n${legalDisclaimer[language as 'en' | 'hi'] || legalDisclaimer.en}`;

      res.status(200).json({
        success: true,
        data: {
          message: fullResponse,
          conversationId: conversationId || `conv_${Date.now()}`,
          timestamp: new Date().toISOString(),
          language
        }
      });
    } catch (error) {
      console.error('Error in sendMessage:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  // Process voice message (speech-to-text + AI response)
  processVoiceMessage: async (req: Request, res: Response) => {
    try {
      const { audioData, language = 'en', conversationId } = req.body;
      
      // Mock speech-to-text processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockTranscription = 'This is a mock transcription of your voice input. In the real implementation, this would use a speech-to-text service.';
      
      // Get AI response
      const aiResponse = mockAIResponses[language as 'en' | 'hi']?.default || mockAIResponses.en.default;
      const fullResponse = `${aiResponse}\n\n${legalDisclaimer[language as 'en' | 'hi'] || legalDisclaimer.en}`;

      res.status(200).json({
        success: true,
        data: {
          transcription: mockTranscription,
          message: fullResponse,
          conversationId: conversationId || `conv_${Date.now()}`,
          timestamp: new Date().toISOString(),
          language
        }
      });
    } catch (error) {
      console.error('Error in processVoiceMessage:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  // Get user's conversations
  getConversations: async (req: Request, res: Response) => {
    try {
      // Mock conversation data
      const conversations = [
        {
          id: 'conv_1',
          title: 'Property Registration Query',
          lastMessage: 'How to register a property in Maharashtra?',
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          messageCount: 5
        },
        {
          id: 'conv_2', 
          title: 'Divorce Process Question',
          lastMessage: 'What is the process for filing divorce?',
          timestamp: new Date(Date.now() - 172800000).toISOString(),
          messageCount: 8
        }
      ];

      res.status(200).json({
        success: true,
        data: { conversations }
      });
    } catch (error) {
      console.error('Error in getConversations:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  // Get specific conversation
  getConversation: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      
      // Mock conversation data
      const conversation = {
        id,
        title: 'Property Registration Query',
        messages: [
          {
            id: 'msg_1',
            content: 'How to register a property in Maharashtra?',
            type: 'user',
            timestamp: new Date(Date.now() - 3600000).toISOString()
          },
          {
            id: 'msg_2',
            content: 'Property registration in Maharashtra involves several steps...',
            type: 'assistant',
            timestamp: new Date(Date.now() - 3600000 + 30000).toISOString()
          }
        ],
        createdAt: new Date(Date.now() - 86400000).toISOString()
      };

      res.status(200).json({
        success: true,
        data: { conversation }
      });
    } catch (error) {
      console.error('Error in getConversation:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  // Create new conversation
  createConversation: async (req: Request, res: Response) => {
    try {
      const { title, language = 'en' } = req.body;
      
      const conversation = {
        id: `conv_${Date.now()}`,
        title: title || 'New Conversation',
        language,
        createdAt: new Date().toISOString(),
        messageCount: 0
      };

      res.status(201).json({
        success: true,
        data: { conversation }
      });
    } catch (error) {
      console.error('Error in createConversation:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  // Text-to-speech conversion
  textToSpeech: async (req: Request, res: Response) => {
    try {
      const { text, language = 'en', voice = 'default' } = req.body;
      
      if (!text) {
        return res.status(400).json({
          success: false,
          message: 'Text is required for TTS'
        });
      }

      // Mock TTS processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In real implementation, this would generate actual audio
      const audioUrl = `https://api.example.com/tts/${Date.now()}.mp3`;

      res.status(200).json({
        success: true,
        data: {
          audioUrl,
          duration: 3.5, // seconds
          language,
          voice
        }
      });
    } catch (error) {
      console.error('Error in textToSpeech:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
};

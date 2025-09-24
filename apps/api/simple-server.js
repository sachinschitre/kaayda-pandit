const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: 'development',
  });
});

// API routes
app.get('/api/legal/categories', (req, res) => {
  res.json({
    success: true,
    data: {
      categories: [
        { id: '1', name: 'Family Law', nameHi: 'पारिवारिक कानून', description: 'Marriage, divorce, custody, adoption' },
        { id: '2', name: 'Property Law', nameHi: 'संपत्ति कानून', description: 'Real estate, land disputes, property rights' },
        { id: '3', name: 'Criminal Law', nameHi: 'आपराधिक कानून', description: 'Crimes, penalties, legal procedures' },
        { id: '4', name: 'Contract Law', nameHi: 'अनुबंध कानून', description: 'Agreements, contracts, business law' },
        { id: '5', name: 'Labor Law', nameHi: 'श्रम कानून', description: 'Employment, workers rights, workplace issues' },
      ],
    },
  });
});

app.get('/api/legal/faq', (req, res) => {
  res.json({
    success: true,
    data: {
      faq: [
        {
          id: '1',
          question: 'What is the process for filing a divorce?',
          questionHi: 'तलाक की अर्जी कैसे दायर करें?',
          answer: 'The divorce process involves filing a petition, serving notice, and court proceedings.',
          answerHi: 'तलाक की प्रक्रिया में अर्जी दायर करना, नोटिस भेजना और अदालती कार्यवाही शामिल है।',
          category: 'Family Law',
        },
        {
          id: '2',
          question: 'How to register a property?',
          questionHi: 'संपत्ति का पंजीकरण कैसे करें?',
          answer: 'Property registration requires documents, payment of stamp duty, and submission to registrar.',
          answerHi: 'संपत्ति पंजीकरण के लिए दस्तावेज, स्टाम्प ड्यूटी का भुगतान और रजिस्ट्रार को जमा करना आवश्यक है।',
          category: 'Property Law',
        },
      ],
    },
  });
});

app.post('/api/legal/query', (req, res) => {
  const { question, category, language = 'hi' } = req.body;
  
  if (!question || !category) {
    return res.status(400).json({
      success: false,
      error: 'Question and category are required',
    });
  }

  // Mock AI response
  const aiResponse = {
    answer: language === 'hi' 
      ? 'आपके प्रश्न का उत्तर जल्द ही प्रदान किया जाएगा। हमारी AI टीम आपके प्रश्न की समीक्षा कर रही है।'
      : 'Your question will be answered soon. Our AI team is reviewing your query.',
    confidence: 0.85,
    sources: ['Legal Database', 'Case Law'],
  };

  res.json({
    success: true,
    data: {
      query: {
        id: Date.now().toString(),
        question,
        category,
        language,
        status: 'pending',
        response: aiResponse,
        createdAt: new Date(),
      },
    },
  });
});

// Mock Chat Endpoints
app.post('/api/chat/message', (req, res) => {
  const { message, language = 'en' } = req.body;
  console.log(`💬 Chat message: "${message}" in language: ${language}`);

  // Mock AI responses
  const responses = {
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

  const disclaimer = {
    en: '⚠️ Legal Disclaimer: This is not professional legal advice. Please consult a qualified lawyer for specific legal matters.',
    hi: '⚠️ कानूनी अस्वीकरण: यह व्यावसायिक कानूनी सलाह नहीं है। विशिष्ट कानूनी मामलों के लिए कृपया एक योग्य वकील से सलाह लें।'
  };

  let response = responses[language]?.default || responses.en.default;
  const messageLower = message.toLowerCase();
  
  if (messageLower.includes('divorce') || messageLower.includes('तलाक')) {
    response = responses[language]?.divorce || responses.en.divorce;
  } else if (messageLower.includes('property') || messageLower.includes('संपत्ति')) {
    response = responses[language]?.property || responses.en.property;
  }

  const fullResponse = `${response}\n\n${disclaimer[language] || disclaimer.en}`;

  // Simulate processing delay
  setTimeout(() => {
    res.status(200).json({
      success: true,
      data: {
        message: fullResponse,
        conversationId: `conv_${Date.now()}`,
        timestamp: new Date().toISOString(),
        language
      }
    });
  }, 1500);
});

app.post('/api/chat/tts', (req, res) => {
  const { text, language = 'en' } = req.body;
  console.log(`🔊 TTS request for: "${text?.substring(0, 50)}..."`);
  
  // Mock TTS response
  setTimeout(() => {
    res.status(200).json({
      success: true,
      data: {
        audioUrl: `https://api.example.com/tts/${Date.now()}.mp3`,
        duration: 3.5,
        language
      }
    });
  }, 1000);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 API Server running on port ${PORT}`);
  console.log(`📚 Health Check: http://localhost:${PORT}/health`);
  console.log(`📋 Legal Categories: http://localhost:${PORT}/api/legal/categories`);
  console.log(`❓ FAQ: http://localhost:${PORT}/api/legal/faq`);
  console.log(`💬 Chat Message: POST http://localhost:${PORT}/api/chat/message`);
  console.log(`🔊 Text-to-Speech: POST http://localhost:${PORT}/api/chat/tts`);
});

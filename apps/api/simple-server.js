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

// Start server
app.listen(PORT, () => {
  console.log(`🚀 API Server running on port ${PORT}`);
  console.log(`📚 Health Check: http://localhost:${PORT}/health`);
  console.log(`📋 Legal Categories: http://localhost:${PORT}/api/legal/categories`);
  console.log(`❓ FAQ: http://localhost:${PORT}/api/legal/faq`);
});

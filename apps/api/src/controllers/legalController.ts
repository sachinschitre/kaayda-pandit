import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { createError } from '../middleware/errorHandler';

// Mock data - replace with actual database operations
const legalQueries: any[] = [];
const legalCategories = [
  { id: '1', name: 'Family Law', nameHi: 'पारिवारिक कानून', description: 'Marriage, divorce, custody, adoption' },
  { id: '2', name: 'Property Law', nameHi: 'संपत्ति कानून', description: 'Real estate, land disputes, property rights' },
  { id: '3', name: 'Criminal Law', nameHi: 'आपराधिक कानून', description: 'Crimes, penalties, legal procedures' },
  { id: '4', name: 'Contract Law', nameHi: 'अनुबंध कानून', description: 'Agreements, contracts, business law' },
  { id: '5', name: 'Labor Law', nameHi: 'श्रम कानून', description: 'Employment, workers rights, workplace issues' },
];

const faqData = [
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
];

export const legalController = {
  async getCategories(req: any, res: Response) {
    res.json({
      success: true,
      data: {
        categories: legalCategories,
      },
    });
  },

  async getFAQ(req: any, res: Response) {
    res.json({
      success: true,
      data: {
        faq: faqData,
      },
    });
  },

  async submitQuery(req: AuthRequest, res: Response) {
    const { question, category, language = 'hi' } = req.body;

    if (!question || !category) {
      throw createError('Question and category are required', 400);
    }

    const query = {
      id: Date.now().toString(),
      question,
      category,
      language,
      userId: req.user?.id || null,
      status: 'pending',
      createdAt: new Date(),
    };

    legalQueries.push(query);

    // Mock AI response
    const aiResponse = {
      answer: language === 'hi' 
        ? 'आपके प्रश्न का उत्तर जल्द ही प्रदान किया जाएगा। हमारी AI टीम आपके प्रश्न की समीक्षा कर रही है।'
        : 'Your question will be answered soon. Our AI team is reviewing your query.',
      confidence: 0.85,
      sources: ['Legal Database', 'Case Law'],
    };

    res.status(201).json({
      success: true,
      data: {
        query: {
          ...query,
          response: aiResponse,
        },
      },
    });
  },

  async getUserQueries(req: AuthRequest, res: Response) {
    const userQueries = legalQueries.filter(q => q.userId === req.user?.id);

    res.json({
      success: true,
      data: {
        queries: userQueries,
      },
    });
  },

  async getQuery(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const query = legalQueries.find(q => q.id === id && q.userId === req.user?.id);

    if (!query) {
      throw createError('Query not found', 404);
    }

    res.json({
      success: true,
      data: {
        query,
      },
    });
  },

  async updateQuery(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const { question, category } = req.body;
    const queryIndex = legalQueries.findIndex(q => q.id === id && q.userId === req.user?.id);

    if (queryIndex === -1) {
      throw createError('Query not found', 404);
    }

    if (question) legalQueries[queryIndex].question = question;
    if (category) legalQueries[queryIndex].category = category;
    legalQueries[queryIndex].updatedAt = new Date();

    res.json({
      success: true,
      data: {
        query: legalQueries[queryIndex],
      },
    });
  },

  async deleteQuery(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const queryIndex = legalQueries.findIndex(q => q.id === id && q.userId === req.user?.id);

    if (queryIndex === -1) {
      throw createError('Query not found', 404);
    }

    legalQueries.splice(queryIndex, 1);

    res.json({
      success: true,
      message: 'Query deleted successfully',
    });
  },

  async getDocuments(req: any, res: Response) {
    const documents = [
      {
        id: '1',
        title: 'Marriage Registration Form',
        titleHi: 'विवाह पंजीकरण फॉर्म',
        type: 'form',
        category: 'Family Law',
        url: '/documents/marriage-form.pdf',
      },
      {
        id: '2',
        title: 'Property Sale Agreement Template',
        titleHi: 'संपत्ति बिक्री समझौता टेम्प्लेट',
        type: 'template',
        category: 'Property Law',
        url: '/documents/property-sale-template.pdf',
      },
    ];

    res.json({
      success: true,
      data: {
        documents,
      },
    });
  },

  async getDocument(req: any, res: Response) {
    const { id } = req.params;
    
    // Mock document data
    const document = {
      id,
      title: 'Sample Legal Document',
      titleHi: 'नमूना कानूनी दस्तावेज',
      content: 'This is a sample legal document content...',
      contentHi: 'यह एक नमूना कानूनी दस्तावेज सामग्री है...',
      type: 'template',
      category: 'General',
    };

    res.json({
      success: true,
      data: {
        document,
      },
    });
  },
};

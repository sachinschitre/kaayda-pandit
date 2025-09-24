import { Router } from 'express';
import { legalController } from '../controllers/legalController';
import { authenticateToken, optionalAuth } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

// Public routes (some legal queries can be accessed without auth)
router.get('/categories', asyncHandler(legalController.getCategories));
router.get('/faq', asyncHandler(legalController.getFAQ));

// Protected routes
router.use(optionalAuth); // Some routes require optional auth

router.post('/query', asyncHandler(legalController.submitQuery));
router.get('/queries', authenticateToken, asyncHandler(legalController.getUserQueries));
router.get('/queries/:id', authenticateToken, asyncHandler(legalController.getQuery));
router.put('/queries/:id', authenticateToken, asyncHandler(legalController.updateQuery));
router.delete('/queries/:id', authenticateToken, asyncHandler(legalController.deleteQuery));

// Legal documents and resources
router.get('/documents', asyncHandler(legalController.getDocuments));
router.get('/documents/:id', asyncHandler(legalController.getDocument));

export { router as legalRoutes };

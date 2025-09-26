import { Router } from 'express';
import { userController } from '../controllers/userController';
import { authenticateToken } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

// User profile routes (require authentication)
router.get('/profile', authenticateToken, asyncHandler(userController.getProfile));
router.put('/profile', authenticateToken, asyncHandler(userController.updateProfile));
router.delete('/profile', authenticateToken, asyncHandler(userController.deleteProfile));

// User preferences (require authentication)
router.get('/preferences', authenticateToken, asyncHandler(userController.getPreferences));
router.put('/preferences', authenticateToken, asyncHandler(userController.updatePreferences));

export { router as userRoutes };

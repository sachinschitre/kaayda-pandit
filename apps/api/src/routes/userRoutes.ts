import { Router } from 'express';
import { userController } from '../controllers/userController';
import { authenticateToken } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// User profile routes
router.get('/profile', asyncHandler(userController.getProfile));
router.put('/profile', asyncHandler(userController.updateProfile));
router.delete('/profile', asyncHandler(userController.deleteProfile));

// User preferences
router.get('/preferences', asyncHandler(userController.getPreferences));
router.put('/preferences', asyncHandler(userController.updatePreferences));

export { router as userRoutes };

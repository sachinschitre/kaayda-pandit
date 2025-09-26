import { Router } from 'express';
import { authController } from '../controllers/authController';
import { authenticateToken } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

// Authentication endpoints
router.post('/register', asyncHandler(authController.register));
router.post('/login', asyncHandler(authController.login));
router.post('/logout', asyncHandler(authController.logout));
router.post('/verify-email', asyncHandler(authController.verifyEmail));
router.post('/resend-verification', asyncHandler(authController.resendVerification));

// Google OAuth
router.get('/google', asyncHandler(authController.googleAuth));
router.get('/google/callback', asyncHandler(authController.googleCallback));

// OTP-based authentication
router.post('/send-otp', asyncHandler(authController.sendOtp));
router.post('/verify-otp', asyncHandler(authController.verifyOtp));
router.post('/login-with-phone', asyncHandler(authController.loginWithPhone));

// Password reset
router.post('/forgot-password', asyncHandler(authController.forgotPassword));
router.post('/reset-password', asyncHandler(authController.resetPassword));

// Profile management (require authentication)
router.post('/setup-profile', authenticateToken, asyncHandler(authController.setupProfile));
router.get('/profile', authenticateToken, asyncHandler(authController.getProfile));
router.put('/profile', authenticateToken, asyncHandler(authController.updateProfile));

export { router as authRoutes };
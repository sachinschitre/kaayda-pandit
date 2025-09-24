import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { createError } from '../middleware/errorHandler';

// Mock user service - replace with actual database operations
const users: any[] = [];

export const userController = {
  async getProfile(req: AuthRequest, res: Response) {
    const user = users.find(u => u.id === req.user?.id);
    if (!user) {
      throw createError('User not found', 404);
    }

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          picture: user.picture,
          preferences: user.preferences || {},
          createdAt: user.createdAt,
        },
      },
    });
  },

  async updateProfile(req: AuthRequest, res: Response) {
    const { name, picture } = req.body;
    const userIndex = users.findIndex(u => u.id === req.user?.id);

    if (userIndex === -1) {
      throw createError('User not found', 404);
    }

    // Update user
    if (name) users[userIndex].name = name;
    if (picture) users[userIndex].picture = picture;
    users[userIndex].updatedAt = new Date();

    res.json({
      success: true,
      data: {
        user: {
          id: users[userIndex].id,
          email: users[userIndex].email,
          name: users[userIndex].name,
          picture: users[userIndex].picture,
          preferences: users[userIndex].preferences || {},
          createdAt: users[userIndex].createdAt,
          updatedAt: users[userIndex].updatedAt,
        },
      },
    });
  },

  async deleteProfile(req: AuthRequest, res: Response) {
    const userIndex = users.findIndex(u => u.id === req.user?.id);

    if (userIndex === -1) {
      throw createError('User not found', 404);
    }

    // Delete user
    users.splice(userIndex, 1);

    res.json({
      success: true,
      message: 'Profile deleted successfully',
    });
  },

  async getPreferences(req: AuthRequest, res: Response) {
    const user = users.find(u => u.id === req.user?.id);
    if (!user) {
      throw createError('User not found', 404);
    }

    res.json({
      success: true,
      data: {
        preferences: user.preferences || {
          language: 'hi',
          theme: 'system',
          notifications: true,
        },
      },
    });
  },

  async updatePreferences(req: AuthRequest, res: Response) {
    const { language, theme, notifications } = req.body;
    const userIndex = users.findIndex(u => u.id === req.user?.id);

    if (userIndex === -1) {
      throw createError('User not found', 404);
    }

    // Update preferences
    users[userIndex].preferences = {
      ...users[userIndex].preferences,
      language: language || users[userIndex].preferences?.language || 'hi',
      theme: theme || users[userIndex].preferences?.theme || 'system',
      notifications: notifications !== undefined ? notifications : users[userIndex].preferences?.notifications || true,
    };

    res.json({
      success: true,
      data: {
        preferences: users[userIndex].preferences,
      },
    });
  },
};

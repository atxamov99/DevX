import { BaseAPI } from './baseAPI';

class UsersAPI extends BaseAPI {
  constructor() {
    super('users');
  }

  async authenticate(email, password) {
    try {
      const users = await this.getAll();
      const user = users.find(u => u.email === email && u.password === password);
      return user || null;
    } catch (error) {
      console.error('Authentication error:', error);
      return null;
    }
  }

  async register(userData) {
    try {
      const users = await this.getAll();
      
      const existingUser = users.find(u => u.email === userData.email);
      if (existingUser) {
        throw new Error('Email already exists');
      }

      const newUser = {
        ...userData,
        id: Date.now(),
        role: 'user',
        dateRegistered: new Date().toISOString().split('T')[0],
      };

      return this.create(newUser);
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  async changePassword(userId, oldPassword, newPassword) {
    try {
      const user = await this.getById(userId);
      if (!user || user.password !== oldPassword) {
        throw new Error('Invalid old password');
      }

      return this.update(userId, { password: newPassword });
    } catch (error) {
      console.error('Password change error:', error);
      throw error;
    }
  }
}

export const usersAPI = new UsersAPI();
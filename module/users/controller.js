import jwt from 'jsonwebtoken';
import { isValidObjectId } from 'mongoose';
import { errorResponse, successResponse } from '../../utils/response.js';
import User from './schema.js';

class UserController {
  async register(req, res) {
    try {
      const { name, email, age } = req.body;

      const exist = await User.findOne({ email });

      if (exist) return errorResponse({ res, message: 'User already exists', statusCode: 400 });

      const userData = await User.create({ name, email, age });

      const user = userData.toObject();

      delete user.__v;
      delete user.createdAt;
      delete user.updatedAt;

      return successResponse({
        res,
        message: 'User created successfully',
        statusCode: 201,
        data: user,
      });
    } catch (error) {
      console.error('Error creating user:', error);
      return errorResponse({ res, message: 'Internal Server Error', statusCode: 500 });
    }
  }

  async login(req, res) {
    try {
      const { name, email } = req.body;

      const userData = await User.findOne({ name, email });

      if (!userData) return errorResponse({ res, message: 'User not found', statusCode: 404 });

      const token = jwt.sign({ id: userData._id, name: userData.name }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES || '1d',
      });

      return successResponse({
        res,
        message: 'User logged in successfully',
        statusCode: 200,
        data: { token, ...userData._doc },
      });
    } catch (error) {
      console.error('Error login user:', error);
      return errorResponse({ res, message: 'Internal Server Error', statusCode: 500 });
    }
  }

  async getUserById(req, res) {
    try {
      const { id } = req.params;

      if (!isValidObjectId(id))
        return errorResponse({ res, message: 'Invalid user id', statusCode: 400 });

      const userData = await User.findById(id).select('name email age').lean();

      if (!userData) return errorResponse({ res, message: 'User not found', statusCode: 404 });

      return successResponse({
        res,
        message: 'User found successfully',
        statusCode: 200,
        data: userData,
      });
    } catch (error) {
      console.error('Error fetching user:', error);
      return errorResponse({ res, message: 'Internal Server Error', statusCode: 500 });
    }
  }

  async getAllUsers(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;

      const pageNumber = parseInt(page);
      const limitNumber = parseInt(limit);

      const [userData, total] = await Promise.all([
        User.find()
          .select('name email age')
          .skip((pageNumber - 1) * limitNumber)
          .limit(limitNumber)
          .lean(),
        User.countDocuments(),
      ]);

      const meta = {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(total / limitNumber),
      };

      return successResponse({
        res,
        message: 'User found successfully',
        data: userData,
        meta,
        statusCode: 200,
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      return errorResponse({ res, message: 'Internal Server Error', statusCode: 500 });
    }
  }

  async updateUser(req, res) {
    try {
      const userId = req.user.id;
      const { name, email, age } = req.body;

      if (!isValidObjectId(userId))
        return errorResponse({ res, message: 'Invalid user id', statusCode: 400 });

      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { name, email, age },
        { new: true, runValidators: true }
      )
        .select('name email age')
        .lean();

      if (!updatedUser) {
        return errorResponse({ res, message: 'User not found', statusCode: 404 });
      }

      return successResponse({
        res,
        message: 'User updated successfully',
        statusCode: 200,
        data: updatedUser,
      });
    } catch (error) {
      console.error('Error updating user:', error);
      return errorResponse({ res, message: 'Internal Server Error', statusCode: 500 });
    }
  }

  async deleteUser(req, res) {
    try {
      const userId = req.user.id;

      if (!isValidObjectId(userId))
        return errorResponse({ res, message: 'Invalid user id', statusCode: 400 });

      const userData = await User.findByIdAndDelete(userId);

      if (!userData) return errorResponse({ res, message: 'User not found', statusCode: 404 });

      return successResponse({
        res,
        message: 'User deleted successfully',
        statusCode: 200,
      });
    } catch (error) {
      console.error('Error deleting users:', error);
      return errorResponse({ res, message: 'Internal Server Error', statusCode: 500 });
    }
  }
}

export default new UserController();

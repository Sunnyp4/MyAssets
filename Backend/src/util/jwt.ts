// utils/jwt.ts
import jwt from 'jsonwebtoken';

export const generateToken = (userId: number): string => {
  return jwt.sign({ id: userId }, 'sunny@prakash', {
    expiresIn: '1h',
  });
};

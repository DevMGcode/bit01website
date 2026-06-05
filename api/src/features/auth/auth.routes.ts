import { Router, Request, Response, NextFunction } from 'express';
import { requireAuth } from '../../shared/middlewares/auth';
import { loginSchema, registerSchema } from './auth.schema';
import * as authService from './auth.service';

export const authRouter = Router();

authRouter.post('/register', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const input = registerSchema.parse(req.body);
    const result = await authService.register(input);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});

authRouter.post('/login', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const input = loginSchema.parse(req.body);
    const result = await authService.login(input);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

authRouter.get('/me', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const me = await authService.getMe(req.user!.sub);
    res.json(me);
  } catch (err) {
    next(err);
  }
});

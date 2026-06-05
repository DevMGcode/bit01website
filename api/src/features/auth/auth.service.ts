import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../../config/env';
import { ConflictError, UnauthorizedError } from '../../shared/errors';
import { User, UserDoc } from './user.model';
import { LoginInput, RegisterInput } from './auth.schema';

function signToken(user: UserDoc): string {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN } as SignOptions,
  );
}

function publicUser(user: UserDoc) {
  return {
    id: user._id.toString(),
    email: user.email,
    name: user.name,
    phone: user.phone,
    role: user.role,
    avatarUrl: user.avatarUrl,
  };
}

export async function register(input: RegisterInput) {
  const exists = await User.findOne({ email: input.email });
  if (exists) throw new ConflictError('El email ya está registrado');

  const passwordHash = await bcrypt.hash(input.password, 10);
  const user = await User.create({
    email: input.email,
    passwordHash,
    name: input.name,
    phone: input.phone,
    role: input.role,
  });

  return { token: signToken(user), user: publicUser(user) };
}

export async function login(input: LoginInput) {
  const user = await User.findOne({ email: input.email });
  if (!user) throw new UnauthorizedError('Credenciales inválidas');

  const ok = await bcrypt.compare(input.password, user.passwordHash);
  if (!ok) throw new UnauthorizedError('Credenciales inválidas');

  return { token: signToken(user), user: publicUser(user) };
}

export async function getMe(userId: string) {
  const user = await User.findById(userId);
  if (!user) throw new UnauthorizedError('Usuario no encontrado');
  return publicUser(user);
}

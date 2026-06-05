import { Schema, model, Document, Types } from 'mongoose';

export type UserRole = 'owner' | 'walker' | 'admin';

export interface UserDoc extends Document {
  _id: Types.ObjectId;
  email: string;
  passwordHash: string;
  name: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDoc>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    role: { type: String, enum: ['owner', 'walker', 'admin'], default: 'owner', index: true },
    avatarUrl: { type: String },
  },
  { timestamps: true },
);

export const User = model<UserDoc>('User', userSchema);

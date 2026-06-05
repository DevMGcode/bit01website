import { Schema, model, Types, Document } from 'mongoose';

export interface WalkerDoc extends Document {
  user: Types.ObjectId;
  bio?: string;
  pricePerHour: number;
  serviceRadiusKm: number;
  baseLocation?: { type: 'Point'; coordinates: [number, number] };
  ratingAvg: number;
  ratingCount: number;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const walkerSchema = new Schema<WalkerDoc>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    bio: { type: String, maxlength: 500 },
    pricePerHour: { type: Number, required: true, min: 0 },
    serviceRadiusKm: { type: Number, default: 5, min: 0 },
    baseLocation: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: undefined },
    },
    ratingAvg: { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0, min: 0 },
    verified: { type: Boolean, default: false },
  },
  { timestamps: true },
);

walkerSchema.index({ baseLocation: '2dsphere' });

export const Walker = model<WalkerDoc>('Walker', walkerSchema);

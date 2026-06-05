import { Schema, model, Types, Document } from 'mongoose';

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface BookingDoc extends Document {
  owner: Types.ObjectId;
  walker: Types.ObjectId;
  dog: Types.ObjectId;
  startAt: Date;
  endAt: Date;
  status: BookingStatus;
  pricing: { total: number; currency: string };
  pickupAddress?: string;
  pickupPoint?: { type: 'Point'; coordinates: [number, number] };
  routePoints: { coordinates: [number, number]; at: Date }[];
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<BookingDoc>(
  {
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    walker: { type: Schema.Types.ObjectId, ref: 'Walker', required: true, index: true },
    dog: { type: Schema.Types.ObjectId, ref: 'Dog', required: true },
    startAt: { type: Date, required: true, index: true },
    endAt: { type: Date, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'],
      default: 'pending',
      index: true,
    },
    pricing: {
      total: { type: Number, required: true, min: 0 },
      currency: { type: String, default: 'COP' },
    },
    pickupAddress: { type: String },
    pickupPoint: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: undefined },
    },
    routePoints: [
      {
        coordinates: { type: [Number], required: true },
        at: { type: Date, required: true },
      },
    ],
  },
  { timestamps: true },
);

export const Booking = model<BookingDoc>('Booking', bookingSchema);

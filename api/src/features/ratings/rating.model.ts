import { Schema, model, Types, Document } from 'mongoose';

export interface RatingDoc extends Document {
  booking: Types.ObjectId;
  from: Types.ObjectId;
  walker: Types.ObjectId;
  stars: number;
  comment?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ratingSchema = new Schema<RatingDoc>(
  {
    booking: { type: Schema.Types.ObjectId, ref: 'Booking', required: true, unique: true },
    from: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    walker: { type: Schema.Types.ObjectId, ref: 'Walker', required: true, index: true },
    stars: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, maxlength: 500 },
  },
  { timestamps: true },
);

export const Rating = model<RatingDoc>('Rating', ratingSchema);

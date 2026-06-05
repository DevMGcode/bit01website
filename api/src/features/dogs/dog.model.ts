import { Schema, model, Types, Document } from 'mongoose';

export interface DogDoc extends Document {
  owner: Types.ObjectId;
  name: string;
  breed?: string;
  ageYears?: number;
  weightKg?: number;
  notes?: string;
  photoUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const dogSchema = new Schema<DogDoc>(
  {
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true, trim: true },
    breed: { type: String, trim: true },
    ageYears: { type: Number, min: 0 },
    weightKg: { type: Number, min: 0 },
    notes: { type: String, maxlength: 500 },
    photoUrl: { type: String },
  },
  { timestamps: true },
);

export const Dog = model<DogDoc>('Dog', dogSchema);

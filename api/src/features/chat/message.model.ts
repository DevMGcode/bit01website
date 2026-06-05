import { Schema, model, Types, Document } from 'mongoose';

export interface MessageDoc extends Document {
  booking: Types.ObjectId;
  from: Types.ObjectId;
  to: Types.ObjectId;
  text: string;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const messageSchema = new Schema<MessageDoc>(
  {
    booking: { type: Schema.Types.ObjectId, ref: 'Booking', required: true, index: true },
    from: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    to: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true, maxlength: 2000 },
    readAt: { type: Date },
  },
  { timestamps: true },
);

export const Message = model<MessageDoc>('Message', messageSchema);

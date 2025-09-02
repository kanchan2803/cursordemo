import mongoose, { Schema, Document } from 'mongoose';

export interface IForm extends Document {
  userId: mongoose.Schema.Types.ObjectId;
  title: string;
  description: string;
  jsonSchema: string;
  createdAt: Date;
}

const FormSchema: Schema = new Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  jsonSchema: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IForm>('Form', FormSchema);

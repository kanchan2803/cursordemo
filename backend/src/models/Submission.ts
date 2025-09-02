import mongoose, { Schema, Document } from 'mongoose';

export interface ISubmission extends Document {
  formId: mongoose.Schema.Types.ObjectId;
  data: Map<string, any>;
  createdAt: Date;
}

const SubmissionSchema: Schema = new Schema({
  formId: { type: mongoose.Schema.Types.ObjectId, ref: 'Form', required: true },
  data: { type: Map, of: Schema.Types.Mixed, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<ISubmission>('Submission', SubmissionSchema);

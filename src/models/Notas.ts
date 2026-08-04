import mongoose, { Document, Schema } from "mongoose";

export type NotasType = Document & {
  title: string;
  subTitle: string;
  content: string;
  favorite: boolean;
};

const NotasSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  subTitle: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  favorite: {
    type: Boolean,
    default: false
  }
});

const NotasApp = mongoose.model<NotasType>("Notas", NotasSchema);
export default NotasApp;

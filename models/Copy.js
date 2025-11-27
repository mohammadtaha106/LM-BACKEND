import mongoose from "mongoose";
const copySchema = new mongoose.Schema(
  {
    bookId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
        required: true,
    },
    status: {
  type: String,
  enum: ['Available', 'Issued', 'Lost', 'Damaged'],
  default: 'Available'
},
barcode: {
    type: String,
    unique: true,
    required: true,
},
  },
  { timestamps: true }
);
export const Copy = mongoose.model("Copy", copySchema);
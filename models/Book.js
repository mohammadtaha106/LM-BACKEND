
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    author: {
      type: String,
      required: true,
    },

    isbn: {
      type: String,
      required: true,
      unique: true,
    },

    genre: {
      type: String,
      required: true,
    },

    publicationYear: {
      type: Number,
      required: false,
    },
    publisher: {
      type: String,
      required: false,
    },

    coverImage: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

export const Book = mongoose.model("Book", bookSchema);

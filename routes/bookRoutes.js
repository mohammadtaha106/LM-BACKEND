import express from "express";
import { Book } from "../models/Book.js";
import { Copy } from "../models/Copy.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { search, genre } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
      ];
    }
   if (genre && genre !== "all") {
    query.genre = genre;
  }

    const books = await Book.find(query);
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const {
      title,
      author,
      isbn,
      genre,
      publicationYear,
      publisher,
      coverImage,
    } = req.body;

    if (!title || !author || !isbn || !genre) {
      return res
        .status(400)
        .json({ message: "Title, Author, ISBN, and Genre are required" });
    }
    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return res
        .status(400)
        .json({ message: "Book with this ISBN already exists" });
    }
    const newBook = new Book({
      title,
      author,
      isbn,
      genre,
      publicationYear,
      publisher,
      coverImage,
    });
    await newBook.save();
    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      author,
      isbn,
      genre,
      publicationYear,
      publisher,
      coverImage,
    } = req.body;
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      { title, author, isbn, genre, publicationYear, publisher, coverImage },
      { new: true }
    );
    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

router.get("/:id/copies", async (req, res) => {
  try {
    const { id } = req.params;
    const copies = await Copy.find({ bookId: id });
    res.status(200).json({
      message: "Copies fetched successfully",
      copies
    });
  } catch (error) {
    
    res.status(500).json({ message: "Server Error", error: error.message });
  }
})


export default router;

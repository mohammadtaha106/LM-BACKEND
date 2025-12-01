import express from "express";

import { Book } from "../models/Book.js";
import { Copy } from "../models/Copy.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { bookId, barcode } = req.body;

    if (!bookId || !barcode) {
      return res
        .status(400)
        .json({ message: "Book ID and Barcode are required" });
    }

    const existingBook = await Book.findById(bookId);
    if (!existingBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    const newCopy = new Copy({
      bookId: bookId,
      barcode,
    });

    await newCopy.save();
    res.status(201).json(newCopy);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const copies = await Copy.find().populate("bookId", "title");
    res.status(200).json({
      message: "Copies fetched successfully",
      copies,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});


router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const copy = await Copy.findById(id).populate("book");
        if (!copy) {
            return res.status(404).json({ message: "Copy not found" });
        }
        res.status(200).json({
            message: "Copy fetched successfully",
            copy
        });
    } catch (error) {
        
        res.status(500).json({ message: "Server Error", error: error.message });
    }
})

router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const updateCopy = await Copy.findByIdAndUpdate(id, {status}, {new:true})
        if (!updateCopy) {
            return res.status(404).json({ message: "Copy not found" });
        }
        res.status(200).json({
            message: "Copy updated successfully",
            updateCopy
        });


        
    } catch (error) {
        
        res.status(500).json({ message: "Server Error", error: error.message });
    }
})

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deleteCopy = await Copy.findByIdAndDelete(id);
        if (!deleteCopy) {
            return res.status(404).json({ message: "Copy not found" });
        }

        res.status(200).json({
            message: "Copy deleted successfully",
        });
    } catch (error) {
        
        res.status(500).json({ message: "Server Error", error: error.message });
    }
})
export default router;

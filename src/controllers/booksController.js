import { deleteBookFromDb } from "../db/books.js"
import pool from "../db/db.js"

async function deleteBook (req, res) {
    const {genreId, bookId} = req.params;
    await deleteBookFromDb(bookId);
    res.redirect(`/genre/${genreId}`);
}
export {deleteBook}

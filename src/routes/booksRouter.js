import { Router } from "express";
import { deleteBook } from "../controllers/booksController.js";


const booksRouter = Router()

booksRouter.post('/genre/:genreId/:bookId', deleteBook)

export default booksRouter
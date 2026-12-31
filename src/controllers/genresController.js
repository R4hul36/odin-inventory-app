import { getBooks } from "../db/books.js";
import { getAllGenres } from "../db/genres.js";

async function getGenres (req, res) {
    const genres = await getAllGenres()
    // console.log(genres)
    res.render('index', {genres})
}

async function getGenreInfo (req, res) {
    const booksInfo = await getBooks(req.params.id)
    console.log(booksInfo)
    res.render('genre', {booksInfo})
}

export {getGenres, getGenreInfo}
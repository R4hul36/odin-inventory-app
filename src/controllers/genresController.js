import { getBooksAndAuthors } from "../db/books.js";
import { getAllGenres } from "../db/genres.js";

async function getGenres (req, res) {
    const genres = await getAllGenres()
    // console.log(genres)
    res.render('index', {genres})
}

async function getGenreInfo (req, res) {
    const bookInfo = getBooksAndAuthors(req.params.id)
    console.log(req.params.id)
    res.send('<h1> hii </h1>')
}

export {getGenres, getGenreInfo}
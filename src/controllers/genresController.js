import { getBooks } from "../db/books.js";
import { checkGenreExists, getAllGenres } from "../db/genres.js";

async function getGenres (req, res) {
    const genres = await getAllGenres()
    // console.log(genres)
    res.render('index', {genres})
}

async function getGenreInfo (req, res, next) {
    const genre = await checkGenreExists(req.params.id)
    if(!genre) {
        const err = new Error ("Genre doesn't exist")
        return next(err)
    }

    const booksInfo = await getBooks(req.params.id)
    console.log(booksInfo)
    res.render('genre', {booksInfo})
}


export {getGenres, getGenreInfo}
import { getBooks } from "../db/books.js";
import { checkGenreExists, getAllGenres } from "../db/genres.js";

async function getGenres (req, res) {
    const genres = await getAllGenres()
    // console.log(genres)
    res.render('index', {genres})
}

async function getGenreInfo (req, res, next) {
    const genre = await checkGenreExists(req.params.id)
    if(genre.length === 0) {
        const err = new Error ("Genre doesn't exist")
        err.statusCode = 404
        return next(err)
    }
    console.log(genre)
    const booksInfo = await getBooks(req.params.id)
    console.log(booksInfo)
    const genreName = genre[0].genre_name
    res.render('genre', {genreName, booksInfo})
}


export {getGenres, getGenreInfo}
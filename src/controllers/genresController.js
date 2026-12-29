import { getAllGenres } from "../db/genres.js";

async function getGenres (req, res) {
    const genres = await getAllGenres()
    console.log(genres)
    res.render('index', {genres})
}

export {getGenres}
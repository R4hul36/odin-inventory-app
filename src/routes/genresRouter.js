import { Router } from "express";
import { getGenreInfo, getGenres } from "../controllers/genresController.js";

const genresRouter = Router()

genresRouter.get('/', getGenres)
genresRouter.get('/genre/:id', getGenreInfo)

export default genresRouter
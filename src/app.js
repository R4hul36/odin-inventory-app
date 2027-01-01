import express from 'express'
import path from 'path';
import genresRouter from './routes/genresRouter.js';
import booksRouter from './routes/booksRouter.js';

const app = express()
const PORT = 3000

app.set('views', path.join(import.meta.dirname, 'views'))
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(import.meta.dirname, 'public')))

app.use('/', genresRouter)
app.use('/', booksRouter)


app.listen(PORT, () => {
    console.log("server running...")
})
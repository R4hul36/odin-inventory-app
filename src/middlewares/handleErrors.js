
export function handleErrors (err, req, res, next) {
    const statusCode = err.statusCode || 500
    console.error(err)

    res.status(statusCode).render('error',{
        statusCode,
        message: statusCode === 500 ? 'Something went wrong' : err.message
    })
}
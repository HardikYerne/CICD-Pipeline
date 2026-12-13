import express from 'express'

const app =exapress()
const PORT = process.env.PORT ?? 8080

app.get('/', (req, res) => {
    res.send('Hello World')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
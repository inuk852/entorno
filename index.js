import express from "express"
import dotenv from "dotenv"
import cors from 'cors'
dotenv.config()
const app = express()
app.use(express.json())
app.use(cors())

const PORT = process.env.PORT || 3000
const USER = process.env.USER
const PASSWORD = process.env.PASSWORD

app.get('/api/config', (req, res) => {
  res.json({
    user: USER,
    password: PASSWORD,
    port: PORT
  })
})

console.log(USER)

app.listen(3000, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
const express = require('express')
const nodemon = require('nodemon')
const mongoose = require('mongoose')
const dotEnv = require('dotenv')
const bodyParser = require('body-parser')
const cors = require('cors');
const path = require('path');

const userRouter = require('./UniqueApp/Routes/userRoute')
const productRoutes = require('./UniqueApp/Routes/productRouter')
const orderRouter = require('./UniqueApp/Routes/orderRouter')


const app  = express()
const port = process.env.port || 5000 ;

dotEnv.config()

app.use(express.json())
app.use(cors())

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/user' , userRouter)
app.use('/products' ,productRoutes)
app.use('/orders' ,orderRouter)

mongoose.connect(process.env.MONGO_URI)
.then(async ()=>{
    console.log('MangoDb connected succesfully');

    const User = require('./UniqueApp/Models/Users');
    await User.init().catch(err => console.warn('Index init warning:', err));

  app.listen(port , ()=> {
    console.log(`Server Running Succesfully ${port}`)
})
})
.catch((error) => {
    console.log(`${error}`)
})







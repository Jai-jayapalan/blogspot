require('dotenv').config()
const express = require('express')
const cors = require('cors')
const app = express()
const connectToDatabase = require('./config/mongodbConfig.js')
const port = process.env.PORT || 5000

// routesImports
const adminRouter = require('./router/adminRouter.js')
const blogRouter = require('./router/blogRouter.js')
<<<<<<< HEAD
const otpRouter = require('./router/otpRouter.js')
=======
>>>>>>> refs/remotes/origin/main

// middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// routes
app.use('/api/v1/admin', adminRouter)
app.use('/api/v1/blog', blogRouter)
<<<<<<< HEAD
app.use('/api/v1/otp', otpRouter)
=======
app.get('/', (req, res) => { return res.send('Hi this is sample server') })
>>>>>>> refs/remotes/origin/main

// listen port
app.listen(port, () => {
    console.log(`Server running on the port http://localhost:${port}`)
    connectToDatabase()
})

import 'dotenv/config'

import express from 'express'

import jwt from 'jsonwebtoken'

// run the db file to establish a connection to MongoDB
import './db.js'

import User from './models/User.js'

import { authMiddleware } from './authMiddleware.js'

const app = express()

const port = process.env.PORT || 3000

// how long the token is valid for
const expiration = "1h"

const secret = process.env.JWT_SECRET

app.use(express.json())


app.post('/register', async (req, res) => {
    try {
        const user = await User.create(req.body)
        res.status(201).json(user)
    }
    catch(e){
        console.error(e);
        res.status(400).json({ message: 'something went wrong' })
    }
})

app.post('/login', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email})
// check if we were not able to find the document based off e-mail
        if (!user) {
            res.status(400).json({ message: "incorrect email or password" })
        }

        const correct = await user.isCorrectPassword(req.body.password)
        if (!correct) {
            res.status(400).json({ message: "incorrect email or password" })
        }



//generating/creating the payload that will be sent to the client
        const payload = {
            id: user._id,
            username: user.username,
            email: user.email
        }

    // generate the token
        const token = jwt.sign({ data: payload }, secret, { expiresIn: expiration })
        console.log(token)

        res.status(200).json({token})
        // res.status(201).json( { message: `Login successful`})
    }
    catch(e) {
        console.error(e);
        res.status(400).json({ message: 'something went wrong' })
    }
})

app.use(authMiddleware);

app.get('/', (req, res) => {
    res.send('Hello World')
})

app.listen(port, () => console.log(`Listening on port: http://localhost:${port}`))
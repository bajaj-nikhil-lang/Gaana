const express = require('express')
const router = express.Router()
const db = require('../db')
const utils = require('../utils')
const cryptoJs = require('crypto-js')
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

// ===================================================

router.get('/', (request, response) => {
    const query = `select * from artist`

    db.query(query, (error, artists) => {
        response.send(utils.createResult(error, artists))
    })
})

// ===================================================

router.post('/', upload.single('thumbnail'), (request, response) => {
    const { firstName, lastName } = request.body

    // get the uploaded filename
    const filename = request.file.filename

    const query = `insert into artist (firstName, lastName, thumbnail) 
        values ('${firstName}', '${lastName}', '${filename}')`

    db.query(query, (error, artists) => {
        response.send(utils.createResult(error, artists))
    })
})

// ===================================================

// put method

// ===================================================

// delete method

// ===================================================

module.exports = router

const express = require('express')
const router = express.Router()
const db = require('../db')
const utils = require('../utils')
const cryptoJs = require('crypto-js')
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

// ===================================================

router.get('/', (request, response) => {
    // const query = `select 
    //     song.id, 
    //     song.title,
    //     song.duration,
    //     song.thumbnail,
    //     song.songFile,
    //     artist.firstName as artistFirstName, 
    //     artist.lastName as artistLastName ,
    //     album.title as albumTitle
    //     from album, artist, song
    //     where song.albumId = album.id and album.artistId = artist.id`

    const query = `select 
        song.id, 
        song.title,
        song.duration,
        song.songFile,
        artist.firstName as artistFirstName, 
        artist.lastName as artistLastName ,
        album.title as albumTitle
        from album, artist, song
        where song.albumId = album.id and album.artistId = artist.id`

    db.query(query, (error, artists) => {
        response.send(utils.createResult(error, artists))
    })
})

// ===================================================

// OLDER METHOD
// router.post('/', upload.single('thumbnail'), (request, response) => {
//     const { title, artistId, albumId, duration } = request.body

//     // get the uploaded filename
//     const filename = request.file.filename

//     const query = `insert into song (title, artistId, albumId, thumbnail, duration) 
//         values ('${title}', '${artistId}', '${albumId}', '${filename}', '${duration}')`

//     db.query(query, (error, songs) => {
//         response.send(utils.createResult(error, songs))
//     })
// })

// ===================================================

// LATEST METHOD
router.post('/', upload.single('songFile'), (request, response) => {
    const { title, artistId, albumId, duration } = request.body

    // get the uploaded filename
    const filename = request.file.filename

    const query = `insert into song (title, artistId, albumId, songFile, duration) 
        values ('${title}', '${artistId}', '${albumId}', '${filename}', '${duration}')`

    db.query(query, (error, songs) => {
        response.send(utils.createResult(error, songs))
    })
})

// ===================================================

// MIDDLE METHOD
// router.post('/songFile/:id', upload.single('songFile'), (request, response) => {
//     const { id } = request.params

//     // get the uploaded filename
//     const filename = request.file.filename

//     const query = `update song set songFile = '${filename}' where id = ${id}`

//     db.query(query, (error, songs) => {
//         response.send(utils.createResult(error, songs))
//     })
// })

// ===================================================

// put method

// ===================================================

// delete method

// ===================================================

module.exports = router

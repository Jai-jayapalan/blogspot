const multer = require('multer')
const path = require('path')

// setup storage engine
const upload = multer({ storage: multer.diskStorage({}) })

module.exports = upload
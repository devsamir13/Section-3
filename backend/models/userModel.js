const { Schema, model } = require('../connection')

const mySchema = new Schema({
    name : {type: String, require: true},
    email : {type: String, unique: true},
    password: {type: String, require},
}, { timestamps: true });

module.exports = model('user', mySchema);
const mongoose = require('mongoose');

const formSchema = new mongoose.Schema ({
    name : {
        type: String,
        required: true
    },
    email : {
        type: String,
        required: true
    },
    number : {
        type: String,
        required: true
    } ,
    city : {
        type: String,
        required: true
    }
} , 

 {
    timestamps : true
 }
)

module.exports = mongoose.model('Form' , formSchema);
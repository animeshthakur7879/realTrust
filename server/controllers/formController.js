const express = require('express');
const expressAsyncHandler = require('express-async-handler');
const Form = require('../models/formSchema');
const NewsLetter = require('../models/newsLetterSchema');

const submitForm = expressAsyncHandler(async (req, res) => {
    const {name , email , number , city} = req.body;

    
    if(!name || !email || !number || !city){
        res.status(400);
        throw new Error("Please provide all required fields");
    }
    
    const newData = await Form.create({
        name,
        email,
        number,
        city
    });
    
    // console.log("HElloo")
    // console.log(newData)

    if(!newData){
        res.status(500);
        throw new Error("Failed to submit form");
    }
    res.status(201).json(newData);
}
)

const subscribeNewsletter = expressAsyncHandler(async (req , res) => {
    const {email} = req.body;

    if(!email){
        res.status(400);
        throw new Error("Please provide an email");
    }   

    const newSubscriber = await NewsLetter.create({email});

    if(!newSubscriber){
        res.status(500);
        throw new Error("Failed to subscribe");
    }

    res.status(201).json(newSubscriber);



});

module.exports = {
    submitForm ,
    subscribeNewsletter
};
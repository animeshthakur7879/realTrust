const express = require('express');
const expressAsyncHandler = require('express-async-handler');
const Project = require('../models/projectSchema');
const Client = require('../models/clientSchema');
// const ContactResponse = require('../models/formSchema');
const Form = require('../models/formSchema');
const NewsLetter = require('../models/newsLetterSchema');

const getAllProjects  = expressAsyncHandler(async (req , res) => {
    const projects = await Project.find();
    if(!projects){
        res.status(404);
        throw new Error("No projects found");
    }

    res.json(projects);
})

const addProject = expressAsyncHandler(async (req , res) => {
    const {imageUrl , name , description} = req.body;

    if(!imageUrl || !name || !description){
        res.status(400);
        throw new Error("Please provide all required fields");
    }

    const project = await Project.create({
        imageUrl,
        name,
        description
    });
    res.status(201).json(project);
})

const updateProject = expressAsyncHandler(async (req , res) => {
    const {pid} = req.params;
    const project = await Project.findById(pid);

    if(!project){
        res.status(404);
        throw new Error("Project not found");
    }

    const updatedProject = await Project.findByIdAndUpdate(pid, req.body, {new: true});
    res.json(updatedProject);
})

const deleteProject = expressAsyncHandler(async (req , res) => {
    const {pid} = req.params;
    const deletedProject = await Project.findByIdAndDelete(pid);

    if(!deletedProject){
        res.status(404);
        throw new Error("Project not found");
    }
    res.json({message: "Project deleted successfully" });
})  


//client 

const getAllClients  = expressAsyncHandler(async (req , res) => {
    const clients = await Client.find();
    if(!clients){
        res.status(404);
        throw new Error("No clients found");
    }
    res.json(clients);
})

const addClient = expressAsyncHandler(async (req , res) => {
    const {imageUrl , name , description} = req.body;

    if(!imageUrl || !name || !description){
        res.status(400);
        throw new Error("Please provide all required fields");
    }

    const client = await Client.create({imageUrl, name, description});

    if(!client){
        res.status(500);
        throw new Error("Failed to create client");
    }
    res.status(201).json(client);
})      

const updateClient = expressAsyncHandler(async (req , res) => {
    const {cid} = req.params;
    const updatedClient = await Client.findByIdAndUpdate(cid, req.body, {new: true});

    if(!updatedClient){
        res.status(404);
        throw new Error("Client not found");
    }   
    res.status(200).json(updatedClient);
})

const deleteClient = expressAsyncHandler(async (req , res) => {
    const {cid} = req.params;
    const deletedClient = await Client.findByIdAndDelete(cid);

    if(!deletedClient){
        res.status(404);
        throw new Error("Client not found");
    }
    res.json({message: "Client deleted successfully" });
})  

//contact form responses

const getAllResponses  = expressAsyncHandler(async (req , res) => {
    const responses = await Form.find();
    if(!responses){
        res.status(404);
        throw new Error("No responses found");
    }
    res.status(200).json(responses);
})

//get newsletter subscribers

const getAllSubscribers  = expressAsyncHandler(async (req , res) => {
    const subscribers = await NewsLetter.find();
    if(!subscribers){
        res.status(404);
        throw new Error("No subscribers found");
    }
    res.status(200).json(subscribers);
})


module.exports = {
    getAllProjects,
    addProject ,
    updateProject,
    deleteProject , 
    getAllClients,
    addClient,
    updateClient,
    deleteClient,
    getAllResponses,
    getAllSubscribers
};  
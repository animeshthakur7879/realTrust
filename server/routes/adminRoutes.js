const express = require('express');
const { getAllProjects, addProject, updateProject, deleteProject, getAllClients, addClient, updateClient, deleteClient, getAllResponses, getAllSubscribers } = require('../controllers/adminController');
const router = express.Router();


router.get('/projects' , getAllProjects);
router.post('/projects' , addProject);
router.put('/projects/:pid' , updateProject);
router.delete('/projects/:pid' , deleteProject);

//client 

router.get('/clients' , getAllClients);
router.post('/clients' , addClient);
router.put('/clients/:cid' , updateClient);
router.delete('/clients/:cid' , deleteClient);


//contatc for 
router.get('/responses' , getAllResponses);

//newsletter subscribers
router.get('/subscribers' , getAllSubscribers)


module.exports = router;
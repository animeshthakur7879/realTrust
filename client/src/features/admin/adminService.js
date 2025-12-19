import axios from "axios";
import { api } from "../../api/api";

const getProjects = async () => {
    const response = await axios.get(`${api}/admin/projects`);
    return response.data;
}

const addProject = async (formData) => {
    const response = await axios.post(`${api}/admin/projects` , formData);
    return response.data;
}

const deleteProject = async (pid) => {
    const response = await axios.delete(`${api}/admin/projects/${pid}`);
    return response.data;
}

const addClient = async (formData) => {
    const response = await axios.post(`${api}/admin/clients` , formData);
    return response.data;
}

const getClients = async () => {
    const response = await axios.get(`${api}/admin/clients`);
    return response.data;
}

const deleteClient = async (cid) => {
    const response = await axios.delete(`${api}/admin/clients/${cid}`);
    return response.data;
}

const getResponses = async () => {
    const response = await axios.get(`${api}/admin/responses`);
    return response.data;
}

const getSubscribers = async () => {
    const response = await axios.get(`${api}/admin/subscribers`);
    return response.data;
}

const adminService = {
    getProjects,
    addProject , 
    deleteProject ,
    addClient ,
    getClients ,
    deleteClient ,
    getResponses , 
    getSubscribers
};

export default adminService;
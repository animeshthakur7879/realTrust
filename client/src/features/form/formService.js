import axios from "axios";
import { api } from "../../api/api";

const submitForm = async (formData) => {
    const response = await axios.post(`${api}/form/submit` , formData);
    return response.data;
    // console.log(response.data)
}

const subscribe = async (email) => {
    const response = await axios.post(`${api}/form/subscribe` , {email});
    return response.data;
}

const formService = {
    submitForm,
    subscribe
};

export default formService;
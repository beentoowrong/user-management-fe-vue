import axios from "axios";

const Api = axios.create({
    // set default endpoint api
    baseURL : 'http://localhost:3000'
})

export default Api

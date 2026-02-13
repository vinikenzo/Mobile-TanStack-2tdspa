import axios from "axios";

export const fetchUsers = async ()=>{
    const response = await axios.get("https://698ddae5b79d1c928ed6c596.mockapi.io/users")
    return response.data; //Retorna os dados (array de usuários)
}



//Função para criar novo usuário
export const createUser = async(newUser) =>{
    const response = axios.post("https://698ddae8b79d1c928ed6c604.mockapi.io/users", newUser)
    return response.data
}
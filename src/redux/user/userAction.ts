import type { Dispatch } from "redux";
import { USER_FETCH_REQUEST,USER_FETCH_SUCCESS,USER_FETCH_FAILURE } from "./userTypes";
import type store from "../store";

const userFetchReq = () =>{
    return {
        type:USER_FETCH_REQUEST
    }
}

const userSuccess = (users:any) => {
    return {
        type:USER_FETCH_SUCCESS,
        payload:users
    }
}

const userFailure = (err:any) => {
    return {
        type:USER_FETCH_FAILURE,
        payload:err
    }
}
//jsonplaceholder.typicode.com/users

const getUsers = async() =>{
    const response =  await fetch("https://jsonplaceholder.typicode.com/users");
       if(response.ok) {
            const data  = await response.json();
            return data
       }
       throw new Error("Somthing wrong")
}



export const fetchUsers = () =>{
    //it does not have to be pure it is allowed to call api functions 
    //thunk funtion returning a function instead of object
    return async(dispatch:Dispatch) => {
        dispatch(userFetchReq())
        try{
            const users = await getUsers();
            dispatch(userSuccess(users))
        }catch(e:any){
            console.log("somthing wrong");
            dispatch(userFailure("somthing Err"))
        }
       
    }
}
import type { Action } from "redux";
import { USER_FETCH_REQUEST,USER_FETCH_SUCCESS,USER_FETCH_FAILURE } from "./userTypes";


const initialState = {
    loading:false,
    users:[],
    error:''
}

export interface UserActionType extends Action<typeof USER_FETCH_REQUEST | typeof USER_FETCH_SUCCESS | typeof USER_FETCH_FAILURE> {
    payload:any
}

export interface UserState  {
    loading:boolean,
    users:Array<any>,
    error:string
}

const userReducer = (state:UserState = initialState,action:UserActionType) =>{
    switch (action.type) {
        case USER_FETCH_REQUEST:{
            return {
                ...state,
                loading:true
            }
        }
        case USER_FETCH_SUCCESS:{
            return {
                ...state,
                loading:false,
                users:action.payload,
                error:''
                
            }
        }
        case USER_FETCH_FAILURE:{
            return {
                ...state,
                loading:false,
                users:[],
                err:action.payload
            }
        }
    
        default: return state;
    }
}

export default userReducer;
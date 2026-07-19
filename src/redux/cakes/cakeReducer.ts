import type { Action } from "redux"
import { BUY_CAKE } from "./cakeTypes"

export interface CakeType {
    noOfCakes:number
}

const initialState = {
    noOfCakes:10
}

const cakeReducer = (state:CakeType=initialState,action:Action) =>{
    switch(action.type){
        case BUY_CAKE:{
            return {
                ...state,
                noOfCakes:state.noOfCakes-1
            }
        }
        default: return state;
    }
}

export default cakeReducer
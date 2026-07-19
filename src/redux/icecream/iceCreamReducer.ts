import type { Action } from "redux"
import { BUY_ICECREAM } from "./iceCreamTypes"

interface IcecreamState {
    noOfIcecream:number
}

const initialState = {
    noOfIcecream:20
}

interface IceCreamAction extends Action<typeof BUY_ICECREAM> {
    payload:number
}

const iceCreamReducer = (state:IcecreamState=initialState,action:IceCreamAction) =>{
    switch (action.type) {
        case BUY_ICECREAM:{
            return {
                ...state,
                noOfIcecream: state.noOfIcecream -action.payload
            }
        }
        default: return state
    }
}

export default iceCreamReducer;
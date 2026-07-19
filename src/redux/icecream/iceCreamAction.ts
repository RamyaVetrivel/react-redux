import { BUY_ICECREAM } from "./iceCreamTypes"

export const buyIceCream = (noOfIcecream:number=1) => {
    return {
        type:BUY_ICECREAM,
        payload:noOfIcecream
    }
}
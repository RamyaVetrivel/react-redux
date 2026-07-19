import { createStore,combineReducers,applyMiddleware } from "redux";
import {createLogger} from "redux-logger";
import { thunk } from "redux-thunk";

import cakeReducer from "./cakes/cakeReducer";
import iceCreamReducer from "./icecream/iceCreamReducer";
import userReducer from "./user/userReducer";


const rootReducer = combineReducers(
    {
        cake:cakeReducer,
        iceCream:iceCreamReducer,
        user:userReducer
    }
)

const logger = createLogger()

// const store = createStore(rootReducer,applyMiddleware(logger,thunk))
const store = createStore(rootReducer,applyMiddleware(thunk))

export type AppStateType = ReturnType<typeof rootReducer>

export default store; 
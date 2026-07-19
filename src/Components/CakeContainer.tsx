import { useDispatch, useSelector } from 'react-redux'

import type { AppStateType } from '../redux/store';
import { buyCake } from '../redux/cakes/cakeAction';

const CakeContainer =()=> {
  const dispatch = useDispatch();
  const cake = useSelector((state:AppStateType)=>state.cake)
  
  return (
    <div>
      <h2>Number of cakes{cake.noOfCakes}</h2>
      <button type='button' onClick={()=>dispatch(buyCake())}>BuyCake</button>
    </div>
  )
}

export default CakeContainer

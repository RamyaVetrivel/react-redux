import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import styled from "styled-components";

import type { AppStateType } from "../redux/store";
import { buyIceCream } from "../redux/icecream/iceCreamAction";

// const Button = styled.button`
//   background-color:black;
//   color:white
// `

function IcecreamContainer() {
  const [number, setNumber] = useState(1);

  const iceCreamState = useSelector((state: AppStateType) => state.iceCream);
  const dispatch = useDispatch();

  return (
    <div>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <h2>No of Icecream {iceCreamState.noOfIcecream}</h2>
      <button type="button" onClick={() => dispatch(buyIceCream(number))}>
        Buy IceCream
      </button>
    </div>
  );
}

export default IcecreamContainer;

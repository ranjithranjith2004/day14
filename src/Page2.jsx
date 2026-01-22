import { useLocation } from "react-router-dom";
import { useState } from "react";

function Page2() {
  const { state } = useLocation();

  const [price, setPrice] = useState(state.price);

  return (
    <div>
      <h2>Page 2</h2>
      <p>Name: {state.name}</p>
      <p>Price: {price}</p>

      <button onClick={() => setPrice(price + 1000)}>
        Increase Price
      </button>
    </div>
  );
}

export default Page2;

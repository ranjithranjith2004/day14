import { useNavigate } from "react-router-dom";

function Page1() {
  const navigate = useNavigate();

  const product = {
    name: "Mobile",
    price: 10000,
  };

  const go = () => {
    navigate("/page2", { state: product });
  };

  return (
    <div>
      <h2>Page 1</h2>
      <button onClick={go}>Go to Page 2</button>
    </div>
  );
}

export default Page1;

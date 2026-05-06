import { useDispatch } from "react-redux";
import { additem } from "./redux/slice";

const Product = () => {
  const dispatch = useDispatch();

  return (
    <div className="container">
      <div className="card">
        <img
          src="https://retailminded.com/wp-content/uploads/2016/03/EN_GreenOlive-1.jpg"
          alt="Product"
        />

        <div className="card-content">
          <h3>Product Name</h3>
          <p className="price">$25</p>

          <button
            onClick={() => dispatch(additem())}
            className="btn"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
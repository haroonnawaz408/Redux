import Cart from "./Cart";
import Product from "./product";

const Heade = () => {
  return (
    <>
      <header className="header">
        <div className="logo">MyShop</div>

        <nav className="nav">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a  href="#">Contact</a>
        </nav>
        <Cart></Cart>
      </header>
      <Product></Product>
    </>
  );
};
export default Heade;

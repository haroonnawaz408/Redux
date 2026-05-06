import { useSelector } from "react-redux";

const AddCart=()=>{
    const selector = useSelector((state)=>state.cart.value)
    console.log(selector);
    return(
        <>
        <div className="cart">
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{selector}</span>
        </div>

        
        </>
    )
}
export default AddCart;
import { useSelector, useDispatch } from "react-redux";
import "./Cart.css";
import { MdDelete } from "react-icons/md";
import { decreaseQty, increaseQty , removeFromCart} from "../CartSlice";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="cart-body" style={{ padding: "20px" }}>
      <h1>Diary Cart</h1>

      {cartItems.length === 0 && <h3>No items in cart</h3>}

      {cartItems.map((item) => (
        <div
          key={item.id}
          style={{
            padding: "15px",
            marginTop: "10px",
            borderRadius: "10px",
          }}
        >
          <div className="card">
            <div className="card-items">
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>₹ {item.price}</p>


              <p>Total: ₹ {item.price * item.qty}</p>

          
              <span>
                <button
                  onClick={() => dispatch(decreaseQty(item.id))}
                  className="add-btn"
                >
                  -
                </button>

                <span className="add-btn">{item.qty}</span>

                <button
                  onClick={() => dispatch(increaseQty(item.id))}
                  className="add-btn"
                >
                  +
                </button>
              </span>

           
              <MdDelete
                className="dlt-btn"
                onClick={() => dispatch(removeFromCart(item.id))}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cart;

import { addToCart } from "../CartSlice";
import "./ProductCard.css";
import { useDispatch } from "react-redux";


const ProductCard = ({ item }) => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart(item));  
    alert("Item added to cart 🛒")
  };

  return (
    <div className="card1">
      <img src={item.image} alt={item.title} />
      <h3>{item.title}</h3>
      <p>₹ {item.price}</p>
      <button className="add-btn" onClick={handleAdd}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;


import ProductCard from './ProductCard'
import './Product.css'


const Product = () => {

    const products = [
  {
    id: 1,
    title: "Diary Milk Chunks",
    price: 399,
    image: "https://images-tastehub.mdlzapps.cloud/images/df639728-283f-4a5c-8781-667fb156db54.png?fm=webp&q=80",
  },
  {
    id: 2,
    title: "Cadbury Caramel Nibbles ",
    price: 499,
    image: "https://images-tastehub.mdlzapps.cloud/images/0d5e5176-3176-4171-b856-fbb164f2dabb.png?fm=webp&q=80",
  },
  {
    id: 3,
    title: "Cadbury Creme Egg 8 Pack",
    price: 699,
    image: "https://images-tastehub.mdlzapps.cloud/images/53915981-d35e-4d4b-a2af-646e182cc4cc.png?fm=webp&q=80",
  },

    {
    id: 4,
    title: "Diary Milk Chunks",
    price: 399,
    image: "https://images-tastehub.mdlzapps.cloud/images/df639728-283f-4a5c-8781-667fb156db54.png?fm=webp&q=80",
  },

    {
    id: 5,
    title: "Diary Milk Chunks",
    price: 399,
    image: "https://images-tastehub.mdlzapps.cloud/images/df639728-283f-4a5c-8781-667fb156db54.png?fm=webp&q=80",
  },
   {
    id: 6,
    title: "Cadbury Caramel Nibbles ",
    price: 499,
    image: "https://images-tastehub.mdlzapps.cloud/images/0d5e5176-3176-4171-b856-fbb164f2dabb.png?fm=webp&q=80",
  },
];
  return (
    <div>
      <div className="product-grid">
        {products.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default Product

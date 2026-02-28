import { ProductCard } from "../components";
import { products } from "../data/products";
import { useShoppingCart } from "../hooks/useShoppingCart";
import "../styles/custom-styles.css";

export const ShoppingPage = () => {
  const { shoppingCard, onProductCountChange } = useShoppingCart();

  return (
    <div>
      <h1>Shopping store</h1>
      <hr />

      <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap" }}>
        {products.map((product, index) => (
          <ProductCard
            product={product}
            key={`${product.id}-${index}`}
            onChange={(product, counter) =>
              onProductCountChange({ count: counter, product })
            }
            value={shoppingCard[product.id]?.count ?? 0}
          >
            <ProductCard.Image />
            <ProductCard.Title />
            <ProductCard.Buttons />
          </ProductCard>
        ))}
      </div>

      <div className="shopping-cart">
        {Object.entries(shoppingCard).map(([key, product]) => (
          <ProductCard
            product={product}
            style={{ width: "100px" }}
            key={key}
            onChange={(product, counter) =>
              onProductCountChange({ count: counter, product })
            }
            value={product.count}
          >
            <ProductCard.Image />
            <ProductCard.Buttons />
          </ProductCard>
        ))}
      </div>
    </div>
  );
};

import styles from "./styles.module.scss";
import ProductCard from "@components/ProductCard/ProductCard";

function ProductList({ products, children }) {
    return (
        <div className={styles.container}>
            {children}

            {products.map((product) => (
                <ProductCard
                    key={product._id}
                    src={product.images[0]}
                    prevSrc={product.images[1]}
                    name={product.name}
                    price={product.price}
                    details={product}
                />
            ))}
        </div>
    );
}

export default ProductList;

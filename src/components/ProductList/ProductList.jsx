import styles from "./styles.module.scss";
import ProductCard from "@components/ProductCard/ProductCard";

function ProductList({ products, children, isHomepage = true }) {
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
                    isHomepage={isHomepage}
                />
            ))}
        </div>
    );
}

export default ProductList;

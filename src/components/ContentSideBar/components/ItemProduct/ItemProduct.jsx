import styles from "./styles.module.scss";

function ItemProduct({ src, name, price, quantity, sku }) {
    const { product, productInfo } = styles;

    return (
        <div className={product}>
            <img src={src} alt={name} />

            <div className={productInfo}>
                <div>{name}</div>

                <div>
                    {quantity && `${quantity} × `}${price}
                </div>

                {sku && <div>SKU: {sku}</div>}
            </div>
        </div>
    );
}

export default ItemProduct;

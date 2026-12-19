import styles from "./styles.module.scss";
import { useState, useContext } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { deleteItem } from "@/apis/cartService";
import { SideBarContext } from "@/contexts/SideBarProvider";
import LoadingTextCommon from "@components/LoadingTextCommon/LoadingTextCommon";

function ItemProduct({
    src,
    nameProduct,
    priceProduct,
    quantity,
    skuProduct,
    sizeProduct,
    productId,
    userId,
}) {
    const {
        product,
        productInfo,
        productName,
        boxQuantity,
        selectQuantity,
        boxClose,
        overlayLoading,
    } = styles;

    const [isDelete, setIsDelete] = useState(false);

    const { handleGetListProductsCart } = useContext(SideBarContext);

    const handleRemoveItem = () => {
        if (isDelete) return;

        setIsDelete(true);

        deleteItem({
            productId,
            userId,
        })
            .then(() => {
                handleGetListProductsCart(userId, "cart");
                setIsDelete(false);
            })
            .catch((err) => {
                console.log(err);
                setIsDelete(false);
            });
    };

    const handleChangeQuantity = (e) => {
        const newQuantity = Number(e.target.value);
        console.log(newQuantity);
    };

    return (
        <div className={product}>
            <img src={src} alt={nameProduct} />

            <div className={boxClose} onClick={handleRemoveItem}>
                <IoCloseOutline size={25} />
            </div>

            <div className={productInfo}>
                <div className={productName}>
                    {nameProduct} - {sizeProduct}
                </div>

                <div className={boxQuantity}>
                    <select
                        className={selectQuantity}
                        value={quantity}
                        onChange={handleChangeQuantity}
                    >
                        {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <span>× ${priceProduct}</span>
                </div>
            </div>

            {isDelete && (
                <div className={overlayLoading}>
                    <LoadingTextCommon />
                </div>
            )}
        </div>
    );
}

export default ItemProduct;

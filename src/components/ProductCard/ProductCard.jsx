import styles from "./styles.module.scss";
import { useContext, useState } from "react";
import { SideBarContext } from "@/contexts/SideBarProvider";
import Button from "@components/Button/Button";
import cls from "classnames";

import { LiaShoppingBagSolid, LiaEyeSolid } from "react-icons/lia";
import { CiHeart } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";

import { addProductToCart } from "@/apis/cartService";
import { ToastContext } from "@/contexts/ToastProvider";
import Cookies from "js-cookie";
import LoadingTextCommon from "@components/LoadingTextCommon/LoadingTextCommon";

function ProductCard({
    src,
    prevSrc,
    name,
    price,
    details,
    isHomepage = true,
}) {
    const {
        container,
        boxImg,
        showImgWhenHover,
        showFncWhenHover,
        boxIcon,
        title,
        priceCl,
        boxSize,
        size,
        isActiveSize,
        textCenter,
        brand,
        boxBtn,
        btnClear,
    } = styles;

    const [sizeChoose, setSizeChoose] = useState("");

    // MỚI 2: State loading và lấy userId
    const [isLoading, setIsLoading] = useState(false);
    const userId = Cookies.get("userId");

    // MỚI 3: Lấy thêm hàm cập nhật giỏ hàng
    const { setIsOpen, setType, setDetailProduct, handleGetListProductsCart } =
        useContext(SideBarContext);

    const { toast } = useContext(ToastContext);

    const handleShowDetailProductSideBar = () => {
        setDetailProduct(details);
        setType("detail");
        setIsOpen(true);
    };

    const handleChooseSize = (value) => {
        setSizeChoose(value);
    };

    const handleClearSize = () => {
        setSizeChoose("");
    };

    // MỚI 4: Hàm xử lý Add to Cart
    const handleAddToCart = async () => {
        if (isLoading) return;

        if (!userId) {
            setType("login");
            setIsOpen(true);
            return;
        }

        if (!sizeChoose) {
            toast.warning("Please select a size!");
            return;
        }

        const data = {
            userId,
            productId: details._id,
            quantity: 1,
            size: sizeChoose,
            isMultiple: true,
        };

        setIsLoading(true);

        try {
            await addProductToCart(data);

            setType("cart");
            setIsOpen(true);

            handleGetListProductsCart(userId, "cart");

            toast.success("Added to cart successfully!");
        } catch (err) {
            console.log(err);
            toast.error("Failed to add product to cart!");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={container}>
            <div className={boxImg}>
                <img src={src} alt={name} />

                <img
                    src={prevSrc || src}
                    alt={name}
                    className={showImgWhenHover}
                />

                <div className={showFncWhenHover}>
                    <div className={boxIcon}>
                        <LiaShoppingBagSolid size={20} />
                    </div>

                    <div className={boxIcon}>
                        <CiHeart size={25} />
                    </div>

                    <div className={boxIcon}>
                        <TfiReload size={20} />
                    </div>

                    <div
                        className={boxIcon}
                        onClick={handleShowDetailProductSideBar}
                    >
                        <LiaEyeSolid size={23} />
                    </div>
                </div>
            </div>

            {!isHomepage && (
                <div className={boxSize}>
                    {details?.size?.map((item) => (
                        <div
                            key={item.name}
                            className={cls(size, {
                                [isActiveSize]: sizeChoose === item.name,
                            })}
                            onClick={() => handleChooseSize(item.name)}
                        >
                            {item.name}
                        </div>
                    ))}
                </div>
            )}

            {!isHomepage && sizeChoose && (
                <div className={btnClear} onClick={handleClearSize}>
                    clear
                </div>
            )}

            <div
                className={cls(title, {
                    [textCenter]: !isHomepage,
                })}
            >
                {name}
            </div>

            {!isHomepage && <div className={brand}>Brand 01</div>}

            <div
                className={cls(priceCl, {
                    [textCenter]: !isHomepage,
                })}
            >
                ${price}
            </div>

            {/* MỚI 5: Gắn sự kiện vào Button */}
            {!isHomepage && (
                <div className={boxBtn}>
                    <Button
                        content={
                            isLoading ? <LoadingTextCommon /> : "ADD TO CART"
                        }
                        onClick={handleAddToCart}
                    />
                </div>
            )}
        </div>
    );
}

export default ProductCard;

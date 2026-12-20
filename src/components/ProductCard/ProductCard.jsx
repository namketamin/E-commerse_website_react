import styles from "./styles.module.scss";
import { useContext, useState } from "react";
import { SideBarContext } from "@/contexts/SideBarProvider";
import Button from "@components/Button/Button";
import cls from "classnames";

// MỚI 1: Import useNavigate
import { useNavigate } from "react-router-dom";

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
    const [isLoading, setIsLoading] = useState(false);

    const userId = Cookies.get("userId");

    // MỚI 2: Khởi tạo navigate
    const navigate = useNavigate();

    const { setIsOpen, setType, setDetailProduct, handleGetListProductsCart } =
        useContext(SideBarContext);

    const { toast } = useContext(ToastContext);

    // MỚI 3: Chuyển sang trang chi tiết
    const handleNavigateToDetail = () => {
        navigate(`/product/${details._id}`);
    };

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
            {/* MỚI 4: Click ảnh để chuyển trang */}
            <div className={boxImg} onClick={handleNavigateToDetail}>
                <img src={src} alt={name} />

                <img
                    src={prevSrc || src}
                    alt={name}
                    className={showImgWhenHover}
                />

                {/* MỚI 5: Ngăn sự kiện click lan lên boxImg */}
                <div
                    className={showFncWhenHover}
                    onClick={(e) => e.stopPropagation()}
                >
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

            {/* MỚI 6: Click tên để chuyển trang */}
            <div
                className={cls(title, {
                    [textCenter]: !isHomepage,
                })}
                onClick={handleNavigateToDetail}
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

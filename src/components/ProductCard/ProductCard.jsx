import styles from "./styles.module.scss";
import { useContext } from "react";
import { SideBarContext } from "@/contexts/SideBarProvider";

import { LiaShoppingBagSolid, LiaEyeSolid } from "react-icons/lia";
import { CiHeart } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";

function ProductCard({ src, prevSrc, name, price, details }) {
    const {
        container,
        boxImg,
        showImgWhenHover,
        showFncWhenHover,
        boxIcon,
        title,
        priceCl,
    } = styles;

    const { setIsOpen, setType, setDetailProduct } = useContext(SideBarContext);

    const handleShowDetailProductSideBar = () => {
        setDetailProduct(details);
        setType("detail");
        setIsOpen(true);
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

            <div className={title}>{name}</div>
            <div className={priceCl}>${price}</div>
        </div>
    );
}

export default ProductCard;

import styles from "./styles.module.scss";

import cartIcon from "@icons/svgs/cartIcon.svg";
import heartIcon from "@icons/svgs/heartIcon.svg";
import reloadIcon from "@icons/svgs/reloadIcon.svg";
import eyeIcon from "@icons/svgs/eyeIcon.svg";

function ProductCard({ src, prevSrc, name, price }) {
    console.log({ src, prevSrc, name, price });
    const {
        container,
        boxImg,
        showImgWhenHover,
        showFncWhenHover,
        boxIcon,
        title,
        priceCl,
    } = styles;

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
                        <img src={cartIcon} alt="" />
                    </div>

                    <div className={boxIcon}>
                        <img src={heartIcon} alt="" />
                    </div>

                    <div className={boxIcon}>
                        <img src={reloadIcon} alt="" />
                    </div>

                    <div className={boxIcon}>
                        <img src={eyeIcon} alt="" />
                    </div>
                </div>
            </div>

            <div className={title}>{name}</div>
            <div className={priceCl}>${price}</div>
        </div>
    );
}

export default ProductCard;

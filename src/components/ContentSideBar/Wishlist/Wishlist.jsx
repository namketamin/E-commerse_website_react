import { CiHeart } from "react-icons/ci";
import HeaderSidebar from "../components/HeaderSidebar/HeaderSidebar";
import ItemProduct from "../components/ItemProduct/ItemProduct";
import Button from "@components/Button/Button";
import styles from "./styles.module.scss";

function WishList() {
    const { container, boxBtn } = styles;

    return (
        <div className={container}>
            <div>
                <HeaderSidebar icon={<CiHeart size={28} />} title="WISHLIST" />

                <ItemProduct
                    src="https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg"
                    name="Scelerisque eleifend"
                    price={435}
                />
            </div>

            <div className={boxBtn}>
                <Button content="VIEW WISHLIST" />

                <Button content="ADD ALL TO CART" isPrimary={false} />
            </div>
        </div>
    );
}

export default WishList;

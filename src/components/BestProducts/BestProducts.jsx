import MainLayout from "@components/Layout/Layout";
import SectionTitle from "@components/SectionTitle/SectionTitle";
import ProductList from "@components/ProductList/ProductList";
import PromotionBanner from "@components/PromotionBanner/PromotionBanner";

import { dataProducts } from "./constant";
import styles from "./styles.module.scss";

function BestProducts({ products = [] }) {
    return (
        <MainLayout>
            <SectionTitle
                title="Our best products"
                description="DON'T MISS SUPER OFFERS"
            />

            <ProductList products={products.slice(0, 14)}>
                <div className={styles.promotion}>
                    <PromotionBanner title="The Classics Make A Comeback" />
                </div>
            </ProductList>
        </MainLayout>
    );
}

export default BestProducts;

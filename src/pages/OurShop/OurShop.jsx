import MyHeader from "@components/Header/Header";
import MainLayout from "@components/Layout/Layout";
import styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";

import Banner from "./components/Banner";
import Filter from "./components/Filter";

import { OurShopProvider, OurShopContext } from "@contexts/OurShopProvider";

import ProductList from "@components/ProductList/ProductList";
import MyFooter from "@components/Footer/Footer";
import Button from "@components/Button/Button";
import LoadingTextCommon from "@components/LoadingTextCommon/LoadingTextCommon";

function OurShopContent() {
    const {
        container,
        functionBox,
        specialText,
        btnBack,
        sectionListProduct,
        boxLoadMore,
    } = styles;

    const navigate = useNavigate();

    const { products, isLoading, handleLoadMore, total, isLoadMore } =
        useContext(OurShopContext);

    const handleBackPreviousPage = () => {
        navigate(-1);
    };

    return (
        <>
            <MyHeader />

            <MainLayout>
                <div className={container}>
                    <div className={functionBox}>
                        <div>
                            Home &gt; <span className={specialText}>Shop</span>
                        </div>

                        <div
                            className={btnBack}
                            onClick={handleBackPreviousPage}
                        >
                            &lt; Return to previous page
                        </div>
                    </div>
                </div>

                <Banner />

                <div className={sectionListProduct}>
                    <Filter />

                    {isLoading ? (
                        <LoadingTextCommon />
                    ) : (
                        <>
                            <ProductList
                                products={products}
                                isHomepage={false}
                            />

                            {products.length < total && (
                                <div className={boxLoadMore}>
                                    <Button
                                        isPrimary={false}
                                        content={
                                            isLoadMore ? (
                                                <LoadingTextCommon />
                                            ) : (
                                                "LOAD MORE PRODUCT"
                                            )
                                        }
                                        onClick={() => {
                                            if (!isLoadMore) {
                                                handleLoadMore();
                                            }
                                        }}
                                    />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </MainLayout>

            <MyFooter />
        </>
    );
}

function OurShop() {
    return (
        <OurShopProvider>
            <OurShopContent />
        </OurShopProvider>
    );
}

export default OurShop;

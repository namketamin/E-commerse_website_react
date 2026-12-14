import MainLayout from "@components/Layout/Layout";
import MyHeader from "@components/Header/Header";
import Banner from "@components/Banner/Banner";
import styles from "./styles.module.scss";
import InfoBar from "@components/InfoBar/InfoBar";
import SectionTitle from "@components/SectionTitle/SectionTitle";
import BestProducts from "@components/BestProducts/BestProducts";
import SaleHomepage from "@components/SaleHomepage/SaleHomepage";
import { useEffect, useState } from "react";
import { getProducts } from "@/apis/productsService";
import Footer from "@components/Footer/Footer";

function HomePage() {
    const { containerHeader } = styles;

    const [listProducts, setListProducts] = useState([]);

    useEffect(() => {
        getProducts()
            .then((res) => {
                console.log("Toàn bộ response:", res);
                console.log("Danh sách sản phẩm:", res.contents);
                console.log("Sản phẩm đầu tiên:", res.contents?.[0]);

                setListProducts(res.contents);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    return (
        <div>
            <div>
                <MyHeader></MyHeader>
                <Banner />
                <InfoBar />

                <BestProducts products={listProducts} />
                <SaleHomepage />
                <Footer />
            </div>
        </div>
    );
}

export default HomePage;

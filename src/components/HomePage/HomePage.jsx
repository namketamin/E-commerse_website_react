import MainLayout from "@components/Layout/Layout";
import MyHeader from "@components/Header/Header";
import Banner from "@components/Banner/Banner";
import styles from "./styles.module.scss";
import InfoBar from "@components/InfoBar/InfoBar";
import SectionTitle from "@components/SectionTitle/SectionTitle";

function HomePage() {
    const { containerHeader } = styles;
    return (
        <div>
            <div>
                <MyHeader></MyHeader>
                <Banner />
                <InfoBar />
                <SectionTitle
                    title="Our best products"
                    description="DON'T MISS SUPER OFFERS"
                />
            </div>
        </div>
    );
}

export default HomePage;

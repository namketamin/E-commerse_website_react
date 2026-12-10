import MainLayout from "@components/Layout/Layout";
import MyHeader from "@components/Header/Header";
import Banner from "@components/Banner/Banner";
import styles from "./styles.module.scss";

function HomePage() {
    const { containerHeader } = styles;
    return (
        <div>
            <div>
                <MyHeader></MyHeader>
                <Banner />
            </div>
        </div>
    );
}

export default HomePage;

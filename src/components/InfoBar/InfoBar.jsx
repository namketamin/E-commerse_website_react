import styles from "./styles.module.scss";
import { dataInfo } from "./constant";
import MainLayout from "@components/Layout/Layout";

function InfoBar() {
    const { container, item, content, title, description } = styles;

    return (
        <MainLayout>
            <div className={container}>
                {dataInfo.map((info, index) => (
                    <div className={item} key={index}>
                        <img src={info.icon} alt={info.title} />

                        <div className={content}>
                            <div className={title}>{info.title}</div>

                            <div className={description}>
                                {info.description}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </MainLayout>
    );
}

export default InfoBar;

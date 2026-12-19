import styles from "../styles.module.scss";
import Button from "@components/Button/Button";

function Banner() {
    const { containerBanner, contentBox, title, boxBtn } = styles;

    return (
        <div className={containerBanner}>
            <div className={contentBox}>
                <div className={title}>The Classics Make A Comeback</div>

                <div className={boxBtn}>
                    <Button content="Buy now" />
                </div>
            </div>
        </div>
    );
}

export default Banner;

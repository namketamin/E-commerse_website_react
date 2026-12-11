import styles from "./styles.module.scss";
import Button from "@components/Button/Button";

function PromotionBanner({ title }) {
    return (
        <div className={styles.container}>
            <h2>{title}</h2>
            <Button content="Buy now" />
        </div>
    );
}

export default PromotionBanner;

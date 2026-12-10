import Button from "@components/Button/Button";
import styles from "./styles.module.scss";

function Banner() {
    const { container, content, title, des } = styles;

    return (
        <div className={container}>
            <div className={content}>
                <h1 className={title}>XStore Marseille04 Demo</h1>
                <div className="des">
                    Make your celebrations even more special.
                </div>
                <Button content={"Go to shop"}></Button>
            </div>
        </div>
    );
}

export default Banner;

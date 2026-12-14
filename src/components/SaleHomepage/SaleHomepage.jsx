import styles from "./styles.module.scss";
import Button from "@components/Button/Button";
import useTranslateXImage from "@/hooks/useTranslateXImage";

function SaleHomepage() {
    const { container, image, content, title, des } = styles;
    const { translateXPosition } = useTranslateXImage();

    return (
        <div className={container}>
            <img
                className={image}
                src="https://xstore.8theme.com/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image_1.jpeg"
                alt="Sale left"
                style={{
                    transform: `translateX(${translateXPosition}px)`,
                    transition: "transform 0.6s ease",
                }}
            />

            <div className={content}>
                <div className={title}>Sale Of The Year</div>

                <div className={des}>
                    Libero sed faucibus facilisis fermentum. Est nibh sed massa
                    sodales.
                </div>

                <Button content="Read more" isPrimary={false} />
            </div>

            <img
                className={image}
                src="https://xstore.8theme.com/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image_2.jpeg"
                alt="Sale right"
                style={{
                    transform: `translateX(-${translateXPosition}px)`,
                    transition: "transform 0.6s ease",
                }}
            />
        </div>
    );
}

export default SaleHomepage;

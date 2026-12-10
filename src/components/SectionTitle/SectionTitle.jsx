import styles from "./styles.module.scss";

function SectionTitle({ title, description }) {
    const { container, subTitle, mainTitle } = styles;

    return (
        <div className={container}>
            <div className={subTitle}>{description}</div>
            <h2 className={mainTitle}>{title}</h2>
        </div>
    );
}

export default SectionTitle;

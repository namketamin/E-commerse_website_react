import styles from "./styles.module.scss";

function Button({ content, isPrimary = true }) {
    const { btn, btnSecondary } = styles;

    return (
        <button className={`${btn} ${isPrimary ? "" : btnSecondary}`}>
            {content}
        </button>
    );
}

export default Button;

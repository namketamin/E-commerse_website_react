import styles from "./styles.module.scss";

function Button({
    content,
    isPrimary = true,
    type = "button",
    onClick,
    style,
}) {
    const { btn, btnSecondary } = styles;

    return (
        <button
            className={`${btn} ${isPrimary ? "" : btnSecondary}`}
            type={type}
            onClick={onClick}
            style={style}
        >
            {content}
        </button>
    );
}

export default Button;

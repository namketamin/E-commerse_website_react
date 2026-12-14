import styles from "../styles.module.scss";

function Menu({ content, href, onClick }) {
    const { menu } = styles;

    return (
        <div className={menu} onClick={onClick}>
            {content}
        </div>
    );
}

export default Menu;

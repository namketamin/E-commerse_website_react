import styles from "../styles.module.scss";
import { useNavigate } from "react-router-dom";

function Menu({ content, href, onClick }) {
    const { menu } = styles;
    const navigate = useNavigate();

    const handleClick = () => {
        if (onClick) {
            onClick();
        } else if (href) {
            navigate(href);
        }
    };

    return (
        <div className={menu} onClick={handleClick}>
            {content}
        </div>
    );
}

export default Menu;

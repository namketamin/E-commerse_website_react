import styles from "./styles.module.scss";
import { dataMenu } from "./constant";
import { Link } from "react-router-dom";

function Footer() {
    const {
        container,
        logo,
        logoTitle,
        logoDes,
        menu,
        payment,
        paymentImg,
        copyright,
    } = styles;

    return (
        <footer className={container}>
            <div className={logo}>
                <div className={logoTitle}>Marseille</div>
                <div className={logoDes}>XSTORE THEME</div>
            </div>

            <nav className={menu}>
                {dataMenu.map((item) => (
                    <Link key={item.href} to={item.href}>
                        {item.content}
                    </Link>
                ))}
            </nav>

            <div className={payment}>
                <div>Guaranteed safe checkout</div>

                <img
                    className={paymentImg}
                    src="https://xstore.8theme.com/elementor2/marseille04/wp-content/uploads/sites/2/elementor/thumbs/Icons-123-pzks3go5g30b2zz95xno9hgdw0h3o8xu97fbaqhtb6.png"
                    alt="Payment methods"
                />
            </div>

            <div className={copyright}>
                Copyright © {new Date().getFullYear()} XStore theme. Created by
                8theme – WordPress WooCommerce themes.
            </div>
        </footer>
    );
}

export default Footer;

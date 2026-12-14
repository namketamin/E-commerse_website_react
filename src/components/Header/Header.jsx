import BoxIcon from "./BoxIcon/BoxIcon";
import { dataBoxIcon, dataMenu } from "./BoxIcon/constant";
import Menu from "./Menu/Menu";
import styles from "./styles.module.scss";
import Logo from "@icons/images/Logo-retina.png";
import reLoadIcon from "@icons/svgs/reLoadIcon.svg";
import heartIcon from "@icons/svgs/heartIcon.svg";
import cartIcon from "@icons/svgs/cartIcon.svg";
import { useContext } from "react";
import { SideBarContext } from "@/contexts/SideBarProvider";

function MyHeader() {
    const {
        containerBoxIcon,
        containerMenu,
        containerHeader,
        containerBox,
        container,
    } = styles;

    const { setIsOpen, setType } = useContext(SideBarContext);

    const handleOpenSideBar = (type) => {
        setIsOpen(true);
        setType(type);
    };

    return (
        <div className={container}>
            <div className={containerHeader}>
                <div className={containerBox}>
                    <div className={containerBoxIcon}>
                        {dataBoxIcon.map((item) => {
                            return (
                                <BoxIcon
                                    type={item.type}
                                    href={item.href}
                                ></BoxIcon>
                            );
                        })}
                    </div>
                    <div className={containerMenu}>
                        {dataMenu.slice(0, 3).map((item) => {
                            return (
                                <Menu
                                    content={item.content}
                                    href={item.href}
                                ></Menu>
                            );
                        })}
                    </div>
                </div>
                <div>
                    <img
                        src={Logo}
                        alt="Logo"
                        style={{ with: "154px", height: "53px" }}
                    />
                </div>
                <div className={containerBox}>
                    <div className={containerMenu}>
                        {dataMenu.slice(3).map((item) => {
                            return (
                                <Menu
                                    key={item.content}
                                    content={item.content}
                                    href={item.href}
                                    onClick={
                                        item.content === "Sign in"
                                            ? () => handleOpenSideBar("login")
                                            : undefined
                                    }
                                />
                            );
                        })}
                    </div>
                    <div className={containerBoxIcon}>
                        <img
                            src={reLoadIcon}
                            width={26}
                            height={26}
                            onClick={() => handleOpenSideBar("compare")}
                        />

                        <img
                            src={heartIcon}
                            width={26}
                            height={26}
                            onClick={() => handleOpenSideBar("wishlist")}
                        />

                        <img
                            src={cartIcon}
                            width={26}
                            height={26}
                            onClick={() => handleOpenSideBar("cart")}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MyHeader;

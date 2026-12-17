import BoxIcon from "./BoxIcon/BoxIcon";
import { dataBoxIcon, dataMenu } from "./BoxIcon/constant";
import Menu from "./Menu/Menu";
import styles from "./styles.module.scss";
import Logo from "@icons/images/Logo-retina.png";

import { BsCart3 } from "react-icons/bs";
import { TfiReload } from "react-icons/tfi";
import { FaRegHeart } from "react-icons/fa";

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
                                    key={item.type}
                                    type={item.type}
                                    href={item.href}
                                />
                            );
                        })}
                    </div>

                    <div className={containerMenu}>
                        {dataMenu.slice(0, 3).map((item) => {
                            return (
                                <Menu
                                    key={item.content}
                                    content={item.content}
                                    href={item.href}
                                />
                            );
                        })}
                    </div>
                </div>

                <div>
                    <img
                        src={Logo}
                        alt="Logo"
                        style={{ width: "154px", height: "53px" }}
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
                        <TfiReload
                            size={20}
                            onClick={() => handleOpenSideBar("compare")}
                        />

                        <FaRegHeart
                            size={20}
                            onClick={() => handleOpenSideBar("wishlist")}
                        />

                        <BsCart3
                            size={20}
                            onClick={() => handleOpenSideBar("cart")}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MyHeader;

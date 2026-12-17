import styles from "./styles.module.scss";

function SideBarTitle({ icon, title }) {
    const { container } = styles;

    return (
        <div className={container}>
            {icon}
            <span>{title}</span>
        </div>
    );
}

export default SideBarTitle;

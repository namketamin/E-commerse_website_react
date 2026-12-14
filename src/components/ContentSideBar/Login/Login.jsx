import { useState } from "react";
import InputCommon from "@components/InputCommon/InputCommon";
import Button from "@components/Button/Button";
import styles from "./styles.module.scss";

function Login() {
    const { container, title, rememberMe, boxButton, lostPassword } = styles;

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();

        // Sau này gọi API đăng nhập tại đây
    };

    return (
        <div className={container}>
            <div className={title}>SIGN IN</div>

            <form onSubmit={handleLogin}>
                <InputCommon
                    label="Username or email"
                    type="text"
                    isRequired={true}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <InputCommon
                    label="Password"
                    type="password"
                    isRequired={true}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <label className={rememberMe}>
                    <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                    />
                    Remember me
                </label>

                <div className={boxButton}>
                    <Button content="LOGIN" />
                </div>
            </form>

            <div className={lostPassword}>Lost your password?</div>
        </div>
    );
}

export default Login;

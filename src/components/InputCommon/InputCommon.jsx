import { useState } from "react";
import styles from "./styles.module.scss";
import { FiEye, FiEyeOff } from "react-icons/fi";

function InputCommon({
    label,
    type = "text",
    isRequired = false,
    value,
    onChange,
}) {
    const { container, labelInput, boxInput, boxIcon } = styles;

    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className={container}>
            <div className={labelInput}>
                {label} {isRequired && <span>*</span>}
            </div>

            <div className={boxInput}>
                <input
                    type={showPassword ? "text" : type}
                    value={value}
                    onChange={onChange}
                    required={isRequired}
                />

                {type === "password" && (
                    <div
                        className={boxIcon}
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <FiEyeOff /> : <FiEye />}
                    </div>
                )}
            </div>
        </div>
    );
}

export default InputCommon;

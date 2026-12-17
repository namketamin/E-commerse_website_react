import { useState } from "react";
import styles from "./styles.module.scss";
import { FiEye, FiEyeOff } from "react-icons/fi";

function InputCommon({
    id,
    label,
    type = "text",
    isRequired = false,
    value,
    onChange,
    formik,
}) {
    const { container, labelInput, boxInput, boxIcon, errorMessage } = styles;

    const [showPassword, setShowPassword] = useState(false);

    const isError = formik?.touched[id] && formik?.errors[id];

    return (
        <div className={container}>
            <label htmlFor={id} className={labelInput}>
                {label} {isRequired && <span>*</span>}
            </label>

            <div className={boxInput}>
                <input
                    id={id}
                    name={id}
                    type={showPassword ? "text" : type}
                    value={formik ? formik.values[id] : value}
                    onChange={formik ? formik.handleChange : onChange}
                    onBlur={formik?.handleBlur}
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

            {isError && <div className={errorMessage}>{formik.errors[id]}</div>}
        </div>
    );
}

export default InputCommon;

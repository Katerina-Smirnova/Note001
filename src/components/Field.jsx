const Field = (props) => {
    const {
        className = '',
        id,
        label,
        typeForm,
        type = 'text',
        value,
        isActive,
        onInput,
        multiline = false,
    } = props
    return (
        <div className={`${typeForm === "search" ? "field" : "output"} ${className}`}>
            {multiline ? (
                <textarea
                    className={typeForm === "search" ? "field__input" : "output__input"}
                    id={id}
                    placeholder=" "
                    autoComplete="off"
                    value={value}
                    onChange={onInput}
                    rows={90}
                />
            ) : (
                <input
                    className={typeForm === "search" ? "field__input" : "output__input"}
                    id={id}
                    placeholder=" "
                    autoComplete="off"
                    type={type}
                    value={value}
                    onChange={onInput}
                />
            )}

            <label
                className={`${typeForm === "search" ? "field__label" : "output__label"} ${isActive ? "active__label" : ""}`}
                htmlFor={id}
            >
                {label}
            </label>
        </div>
    )
}
export default Field
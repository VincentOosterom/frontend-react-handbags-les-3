function Button({title, url, disabled}) {
    const onClick = () => {
        if (!disabled && url) {
            window.location.href = url;
        }
    }

    return (
        <button
            className="button"
            type="button"
            onClick={onClick}
            disabled={disabled}>
            <p>{title}</p>
        </button>
    )
}

export default Button
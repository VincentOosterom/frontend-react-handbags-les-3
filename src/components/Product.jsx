function ProductCard({label, price, image, name}) {
    return (
        <article
            className="product">
            {label && <span>{label}</span>}
            <img src={image} alt={name}/>
            <p>{name}</p>
            <h4>€{price}</h4>
        </article>
    )
}

export default ProductCard
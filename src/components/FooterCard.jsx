function FooterCard({image, title, subTitle}) {
    return (
        <section>
            <img src={image} alt={name}/>
            <h2>{title}</h2>
            <p>{subTitle}</p>
        </section>

    )
}

export default FooterCard;
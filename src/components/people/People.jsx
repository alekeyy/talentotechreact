function People({nombre, rol, email, linkedinURL, fotoURL}){
    const iniciales = nombre.split(" ").map(parte => parte[0]).join("").slice(0, 2);

    return <>
        <div className="person-card">
            {fotoURL
                ? <img className="person-photo" src={fotoURL} alt={nombre} loading="lazy" />
                : <div className="person-photo">{iniciales}</div>}
            <div>
                <h5 className="person-name">{nombre}</h5>
                <p className="person-position">{rol}</p>
                {email && <a href={`mailto:${email}`}>{email}</a>}
                {linkedinURL && <a href={linkedinURL} target="_blank" rel="noreferrer">LinkedIn</a>}
            </div>
        </div>
    </>
}

export default People

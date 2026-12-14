import { FaEnvelope, FaLinkedinIn } from "react-icons/fa";

function People({nombre, rol, email, linkedinURL, fotoURL}){
    const iniciales = nombre.split(" ").map(parte => parte[0]).join("").slice(0, 2);

    return (
        <article className="person-card">
            {fotoURL
                ? <img className="person-photo" src={fotoURL} alt={nombre} loading="lazy" />
                : <div className="person-photo" aria-hidden="true">{iniciales}</div>}
            <h3 className="person-name">{nombre}</h3>
            <span className="tag tag-accent-2 person-position">{rol}</span>
            {/* Contacto como íconos: el texto completo queda en el aria-label y el title */}
            <div className="person-contacto">
                {email && (
                    <a href={`mailto:${email}`} aria-label={`Escribirle a ${nombre}`} title={email}>
                        <FaEnvelope aria-hidden="true" />
                    </a>
                )}
                {linkedinURL && (
                    <a href={linkedinURL} target="_blank" rel="noreferrer" aria-label={`LinkedIn de ${nombre}`} title="LinkedIn">
                        <FaLinkedinIn aria-hidden="true" />
                    </a>
                )}
            </div>
        </article>
    )
}

export default People

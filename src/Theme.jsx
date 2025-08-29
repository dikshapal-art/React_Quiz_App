
const Theme = ({themestyle , lightstyle , darkstyle}) => {
    return (
        <>
        <div className="flex">
            <button className="btn btn-dark me-2" onClick={() => themestyle(darkstyle)}>dark</button>
            <button className="btn btn-light me-2" onClick={() => themestyle(lightstyle)}>light</button>
            <button className="btn btn-info me-2" onClick={() => themestyle(darkstyle)}>computer</button>
        </div>
        </>
    );
}

export default Theme
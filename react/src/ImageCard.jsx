const ImageCard = (props) => {
  return (
    <div className="image-card">
      <img
        src={props.image}
        alt={props.title}
        onClick={() => props.onImageClick(props.image)}
      />
      <div className="image-info">
        <h3>{props.title}</h3>
        <p>{props.category}</p>
      </div>
    </div>
  );
};

export default ImageCard;
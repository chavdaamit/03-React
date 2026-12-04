function ExampleCarouselImage({ text, image }) {
  return (
    <img
      className="d-block w-100"
      src={image}
      alt={text}
      style={{ height: "400px", objectFit: "cover" }}
    />
  );
}

export default ExampleCarouselImage;

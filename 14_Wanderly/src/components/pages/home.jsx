import { Image } from "react-bootstrap";
import Carousel from "react-bootstrap/Carousel";

function ControlComponents() {
  return (
    <Carousel>
      <Carousel.Item style={{ height: "95vh" }}>
        <video
          autoPlay
          muted
          loop
          src="https://www.pexels.com/download/video/5735794/"
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        ></video>
        <Carousel.Caption>
          <h3 className="fst-italic">First slide label</h3>
          <p className="fst-italic fs-4">
            Nulla vitae elit libero, a pharetra augue mollis interdum.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item style={{ height: "95vh" }}>
        <video
          autoPlay
          muted
          loop
          src="https://videos.pexels.com/video-files/2169880/2169880-hd_1920_1080_30fps.mp4"
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        ></video>
        <Carousel.Caption>
          <h3 className="fst-italic">Second slide label</h3>
          <p className="fst-italic fs-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item style={{ height: "95vh" }}>
        <Image
          src="https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg"
          alt="slide-2"
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        ></Image>
        <Carousel.Caption>
          <h3 className="text-dark fst-italic">Third slide label</h3>
          <p className="fs-4 text-dark fst-italic">
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default ControlComponents;

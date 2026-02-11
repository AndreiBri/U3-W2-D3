import { useRef } from "react";
import { Container, Row, Button } from "react-bootstrap";
import Movies from "./Movies";
import "./MyMain.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const TvShows = (props) => {
  const rowRefTrending = useRef();
  const rowRefWatchAgain = useRef();
  const rowRefNewRelease = useRef();

  const scrollPrev = (rowRef) => {
    if (rowRef.current) {
      rowRef.current.scrollLeft -= rowRef.current.clientWidth;
    }
  };

  const scrollNext = (rowRef) => {
    if (rowRef.current) {
      rowRef.current.scrollLeft += rowRef.current.clientWidth;
    }
  };

  return (
    <div className={props.className}>
      <h1 className="text-center">Tv Show</h1>
      <Container fluid className="px-4 mb-3">
        {/* Trending Now */}
        <h4 className="mt-4">Trending Now</h4>
        <div className="carousel-container">
          <Button variant="link" className="text-white" onClick={() => scrollPrev(rowRefTrending)}>
            <i className="bi bi-arrow-left-circle fs-3 btnleft"></i>
          </Button>
          <Row className="flex-nowrap overflow-x-hidden carousel-row" ref={rowRefTrending}>
            <Movies s="Friends" />
          </Row>
          <Button variant="link" className="text-white" onClick={() => scrollNext(rowRefTrending)}>
            <i className="bi bi-arrow-right-circle fs-3 btnright"></i>
          </Button>
        </div>

        {/* Watch it Again */}
        <h4 className="mt-4">Watch it Again</h4>
        <div className="carousel-container">
          <Button variant="link" className="text-white" onClick={() => scrollPrev(rowRefWatchAgain)}>
            <i className="bi bi-arrow-left-circle fs-3 btnleft"></i>
          </Button>
          <Row className="flex-nowrap overflow-x-hidden carousel-row" ref={rowRefWatchAgain}>
            <Movies s="Twilight" />
          </Row>
          <Button variant="link" className="text-white" onClick={() => scrollNext(rowRefWatchAgain)}>
            <i className="bi bi-arrow-right-circle fs-3 btnright"></i>
          </Button>
        </div>

        {/* New Release */}
        <h4 className="mt-4">New Release</h4>
        <div className="carousel-container">
          <Button variant="link" className="text-white" onClick={() => scrollPrev(rowRefNewRelease)}>
            <i className="bi bi-arrow-left-circle fs-3 btnleft"></i>
          </Button>
          <Row className="flex-nowrap overflow-x-hidden carousel-row" ref={rowRefNewRelease}>
            <Movies s="Breaking Bad" />
          </Row>
          <Button variant="link" className="text-white" onClick={() => scrollNext(rowRefNewRelease)}>
            <i className="bi bi-arrow-right-circle fs-3 btnright"></i>
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default TvShows;

import { Container, Row, Col } from "react-bootstrap";
import MovieCard from "./MovieCard.jsx";

const MovieList = ({ movies }) => {
  return (
    <Container>
      <Row>
        {movies.map((movie) => (
          <Col md={4} key={movie.id} className="mb-3">
            <MovieCard movieDital={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MovieList;

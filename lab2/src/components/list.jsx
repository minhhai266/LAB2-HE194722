import { Container, Row, Col } from "react-bootstrap";
import MovieItem from "./MovieItem";

const MovieList = ({ movies }) => {
  return (
    <Container>
      <Row>
        {movies.map((movie) => (
          <Col md={4} key={movie.id} className="mb-3">
            <MovieItem movie={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MovieList;

import React, { useState } from "react";
import { Card, Button, Badge } from "react-bootstrap";
import movieImg from "../lab2_datas/movies.png";

function MovieCard({ movieDital }) {
  const [tiketAvai, setTicketAvai] = useState(movieDital.availableTickets);
  const isSoldOut = tiketAvai <= 0;
  const onBuyTicket = () => {
    setTicketAvai((availableTickets) => Math.max(0, availableTickets - 1));
  };
  return (
    <Card>
      <Card.Img variant="top" src={movieImg} />

      <Card.Body className="text-center">
        <Card.Title>{movieDital.name}</Card.Title>

        <Badge bg={isSoldOut ? "secondary" : "success"}>
          {isSoldOut ? "Sold Out" : movieDital.status}
        </Badge>

        <Card.Text className="fw-bold mt-2">
          {movieDital.price.toLocaleString("en-US")} VND
        </Card.Text>
        <Card.Text>Available tickets: {tiketAvai}</Card.Text>

        <Button
          variant="primary"
          className="w-100"
          disabled={isSoldOut}
          onClick={onBuyTicket}
        >
          BUY TICKET
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;

import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import MovieCard from './components/MovieCard';

test('renders movies and disables buying tickets for sold-out movies', () => {
  render(<App />);
  expect(screen.getByText('Avengers: Endgame')).toBeInTheDocument();
  const soldOutCard = screen.getByText('Inside Out 2').closest('.card');
  expect(within(soldOutCard).getByText('Sold Out')).toBeInTheDocument();
  expect(within(soldOutCard).getByRole('button', { name: 'BUY TICKET' })).toBeDisabled();
});

test('buying the last ticket updates availability and disables further purchases', () => {
  render(<MovieCard movieDital={{
    name: 'Last ticket',
    availableTickets: 1,
    price: 90000,
    status: 'Now Showing',
  }} />);
  const buyButton = screen.getByRole('button', { name: 'BUY TICKET' });
  expect(buyButton).toBeEnabled();
  fireEvent.click(buyButton);
  expect(screen.getByText('Available tickets: 0')).toBeInTheDocument();
  expect(screen.getByText('Sold Out')).toBeInTheDocument();
  expect(buyButton).toBeDisabled();
  fireEvent.click(buyButton);
  expect(screen.getByText('Available tickets: 0')).toBeInTheDocument();
});

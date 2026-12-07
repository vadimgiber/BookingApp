const bookings = [];

export function addBooking(name, date) {
  const booking = { name, date };
  bookings.push(booking);
  return booking;
}

export function getBookings() {
  return bookings;
}

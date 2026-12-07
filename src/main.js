import { addBooking, getBookings } from './booking.js';

addBooking('Вадим', '2026-12-10');

console.log('Список бронювань:');
console.log(getBookings());

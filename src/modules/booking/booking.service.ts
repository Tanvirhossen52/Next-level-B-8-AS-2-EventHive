import { pool } from "../../config/db";
import AppError from "../../middleware/error.middleware";
import type { Ibookings } from "./booking.interface";

const ticketsBookedIntoDB = async (payload: Ibookings, userId: number) => {
  const { event_id, tickets_booked } = payload;

    if (!event_id || !tickets_booked || Number(tickets_booked) <= 0) {
    throw new AppError("event_id and positive tickets_booked are required", 400);
  }


  const eventResult = await pool.query(
    `
            SELECT * FROM events
            WHERE id = $1
            `,
    [event_id],
  );

  if (eventResult.rows.length === 0) {
    throw new AppError("not found", 404);
  }

  const event = eventResult.rows[0];

  if (event.organizer_id === userId) {
    throw new AppError("organizers cannot book their own events", 403);
  }

  if (event.available_seats < tickets_booked) {
    throw new AppError("Insufficient seats", 400);
  }

  const evantDate = new Date(event.date);
  const nowDate = new Date();
  if (evantDate < nowDate) {
    throw new AppError("event already passed", 400);
  }

  const total_price = Number(event.price) * Number(tickets_booked);

  const result = await pool.query(
    `
  INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
  VALUES ($1, $2, $3, $4, $5)
  RETURNING *;
  `,
    [event_id, userId, tickets_booked, total_price, "confirmed"],
  );
  await pool.query(`
  UPDATE events SET available_seats = available_seats -$1 WHERE
  id =$2
  `,
    [tickets_booked, event_id],
  );

  return result.rows[0];
};

const getBookingIntoDB = async (userId: string) => {
const result = await pool.query(
  /*sql*/ `
  SELECT
    b.id,
    json_build_object(
      'id', e.id,
      'title', e.title,
      'date', e.date,
      'location', e.location
    ) AS event,
    b.tickets_booked,
    b.total_price,
    b.status,
    b.created_at
  FROM bookings b
  INNER JOIN events e ON b.event_id = e.id
  WHERE b.attendee_id = $1
  ORDER BY b.created_at DESC, b.id DESC;
  `,[userId]);

  return result.rows;
};

const cancelBookingIntoDB = async (bookingId: string, userId: number) => {
  const bookingChack = await pool.query(
    `
    
            SELECT * FROM bookings
            WHERE id = $1
    `,
    [bookingId],
  );

 
  if (bookingChack.rows.length === 0) {
    throw new AppError("booking not found", 404);
  }
 const booking = bookingChack.rows[0]
  if (booking.attendee_id !== userId) {
    throw new AppError(" booking belongs to another user", 403);
  }
  if (booking.status === "cancelled") {
    throw new AppError("already cancelled", 409);
  }

  const eventResult = await pool.query(`
    SELECT * FROM events 
    WHERE id =$1
    `,[booking.event_id])
const event =eventResult.rows[0]

    if (!event) {

       throw new AppError("Not Found", 404);
    }
  if (new Date(event.date) <= new Date()) {
    throw new AppError("event already passed", 400);
  }

const updateBookingResult = await pool.query(
    `
      UPDATE bookings
      SET status = 'cancelled',
          updated_at = NOW()
      WHERE id = $1
      RETURNING *;
    `,
    [bookingId],
  );

  await pool.query(
    `
      UPDATE events
      SET available_seats = available_seats + $1
      WHERE id = $2
    `,
    [booking.tickets_booked,booking.event_id],
  );

  return updateBookingResult.rows[0];

};

export const bookingService = {
  ticketsBookedIntoDB,
  getBookingIntoDB,
  cancelBookingIntoDB,
};

import { pool } from "../../config/db";
import AppError from "../../middleware/error.middleware";
import type { Ievent, IUpdateUserPayload } from "./event.interface";

const createEventIntoDB = async (payload: Ievent, organizer_id: number) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;
  if (
    !title ||
    !date ||
    !location ||
    total_seats === undefined ||
    total_seats === null ||
    price === undefined ||
    price === null
  ) {
    throw new AppError(
      "title, date, location, total_seats, and price are required",
      400,
    );
  }
  if (Number(total_seats) <= 0) {
    throw new AppError("total_seats must be greater than 0", 400);
  }

  if (Number(price) < 0) {
    throw new AppError("price cannot be negative", 400);
  }

  const result = await pool.query(
    `
    INSERT INTO events(title,description,category,date,location,total_seats,available_seats,price,organizer_id)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *
    `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      total_seats,
      price,
      organizer_id,
    ],
  );
  return result.rows[0];
};

const getAllEventsIntoDB = async (search?: string) => {
  const term = search?.trim();
  const params: string[] = [];
  let whereClause = "";

  if (term) {
    params.push(`%${term}%`);
    whereClause = `WHERE title ILIKE $1 OR location ILIKE $1 OR category ILIKE $1`;
  }

  const  result  = await pool.query(
    `SELECT * FROM events ${whereClause} ORDER BY id ASC;`,
    params,
  );

  return result.rows;
};

const getSingleEventsIntoDB = async (id: string) => {
  const eventResult = await pool.query(
    `
            SELECT * FROM events
            WHERE id = $1
            `,
    [id],
  );
  if (eventResult.rows.length === 0) {
    throw new AppError("event not found", 404);
  }

  const event = eventResult.rows[0];

  const organizerResult = await pool.query(
    `
       SELECT id, name, email FROM users
            WHERE id = $1
      `,
    [event.organizer_id],
  );

  const data = { ...event, organizer: organizerResult.rows[0] || null };

  return data;
};

const updateEventIntoDB = async (
  payload: IUpdateUserPayload,
  reqOrganizer_id: number,
  id: string,
) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const verfyFeild = [
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
  ].every((v) => v === undefined);
  if (verfyFeild) {
    throw new AppError("empty body ", 400);
  }
  const eventResult = await pool.query(
    `
            SELECT * FROM events
            WHERE id = $1
            `,
    [id],
  );

  if (eventResult.rowCount === 0) {
    throw new AppError("event not found", 404);
  }

  if (eventResult.rows[0].organizer_id !== reqOrganizer_id) {
    throw new AppError("not the owner", 403);
  }
  let newAvailableSeats = null;

  if (total_seats !== undefined) {
    const soldResult = await pool.query(
      `
      SELECT COALESCE(SUM(tickets_booked), 0) AS sold
      FROM bookings
      WHERE event_id = $1 AND status = 'confirmed'
      `,
      [id],
    );

    const soldTickets = Number(soldResult.rows[0].sold);
    const availableSeats = Number(total_seats) - soldTickets;

    if (availableSeats < 0) {
      throw new AppError("Bad Request", 400);
    }

    newAvailableSeats = availableSeats;
  }

  const result = await pool.query(
    `
    UPDATE events
    SET 
      title = COALESCE($1,  title),
      description = COALESCE($2,description),
      category = COALESCE($3,category),
       date = COALESCE($4, date),
       location = COALESCE($5, location),
       total_seats = COALESCE($6, total_seats),
       available_seats = COALESCE($7, available_seats),
       price = COALESCE($8,price)
    WHERE id = $9
    RETURNING *;
    
  
     
    `,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      newAvailableSeats,
      price ?? null,
      id,
    ],
  );

  return result.rows[0];
};
const deleteEventIntoDB = async (reqOrganizerId: number, eventId: string) => {
  console.log(eventId);

  const eventResult = await pool.query(`SELECT * FROM events WHERE id = $1`, [
    eventId,
  ]);

  if (eventResult.rows.length === 0) {
    throw new AppError("not found", 404);
  }

  const event = eventResult.rows[0];
  if (event.organizer_id !== reqOrganizerId) {
    throw new AppError("not the owner", 403);
  }
  const bookingCheck = await pool.query(
    `
    SELECT COUNT(*) FROM bookings WHERE event_id =$1 AND status = 'confirmed'

    `,
    [eventId],
  );
  if (Number(bookingCheck.rows[0].count) > 0) {
    throw new AppError("event has confirmed bookings", 400);
  }
  const result = await pool.query(
    `
    DELETE FROM events
    WHERE id =$1
    RETURNING *;
    `,
    [eventId],
  );

  return result;
};

export const eventService = {
  createEventIntoDB,
  getAllEventsIntoDB,
  getSingleEventsIntoDB,
  updateEventIntoDB,
  deleteEventIntoDB,
};

import express, { type Express, type NextFunction, type Request, type Response } from 'express';

import { authRouter } from './modules/auth/auth.route';
import { eventRouter } from './modules/event/event.route';
import { bookingsRouter } from './modules/booking/booking.route';
import globalErrorHandler from './middleware/globalErrorHandler';

const app: Express = express();
app.use(express.json())
app.use(express.text())
app.use(express.urlencoded({extended:true}))


app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.use("/api/v1/auth",authRouter)
app.use("/api/v1/events",eventRouter)
app.use("/api/v1/bookings",bookingsRouter)

app.use(globalErrorHandler);

export default app
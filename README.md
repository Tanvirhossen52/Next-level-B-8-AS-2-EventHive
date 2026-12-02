# EventHive Backend API

RESTful API for event management and ticket booking built with **Node.js**, **Express**, **TypeScript**, and **PostgreSQL**, bundled with **tsup** and deployed on **Vercel**.

## Overview

EventHive provides endpoints for user authentication, event creation and ownership-protected updates, seat availability tracking, ticket booking creation, and booking cancellation with automatic seat restoration.

## Links

- **Live Deployment URL:** `https://event-hive-assignment2.vercel.app/`
- **Video url:** `https://drive.google.com/file/d/11BrisQ85h6HzYw8m7WrPENWDen50Pl9A/view?usp=drive_link or https://drive.google.com/file/d/1zVLhx4O2RX3_bgnI-yY_uZJi9U5ahZ-k/view?usp=drive_link`

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** PostgreSQL (`pg`)
- **Bundler:** `tsup`
- **Deployment:** Vercel

## Project Structure

```text
├── api/
│   └── index.ts              # Vercel serverless entry point
├── src/
│   ├── app.ts                # Express app, middlewares, and routes
│   ├── server.ts             # Local server startup & DB check
│   ├── config/               # Environment & PostgreSQL pool config
│   │    ├── db.ts
│   │    └── env.ts 
│   ├── middlewares/          # Auth & validation middlewares
│   │      ├── auth.middleware.ts
│   │      └── error.middleware.ts     
│   ├── utils/       
│   └── modules/    
│          ├── auth/
│          ├── event/
│          └── booking/─                 
├── .env.example
├── package.json
├── tsconfig.json
└── vercel.json


## env file

DATABASE_URL=postgresql://neondb_owner:npg_QeVtYdGZ59Mc@ep-aged-boat-biyzeasc.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=verify-full&channel_binding=require
JWT_SECRET= "fdfsfsfdgfcvdfvdvd"
JWT_EXPIRES_IN=7d 
PORT=7000
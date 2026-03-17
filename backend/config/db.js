import {neon} from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();

const { PGHOST, PGDATABASE, PGUSER, PGPASSWORD }= process.env;

//creates a SQL connection using env variables
export const sql = neon(
    `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require`
);

// #psql 'postgresql://neondb_owner:npg_iPBnQGeE91Zg@ep-ancient-mud-aitmpevz-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'
console.log("ENV CHECK:", {
  PGHOST: process.env.PGHOST,
  PGDATABASE: process.env.PGDATABASE,
  PGUSER: process.env.PGUSER,
  PGPASSWORD: process.env.PGPASSWORD,
});
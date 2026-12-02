import app from "./app"
import config from "./config/env";
import { init_DB, pool } from './config/db';


const main_server= async()=>{
try {
    await init_DB()
         const time = await pool.query(`SELECT NOW()`)
     console.log("Database connection succesfulle time:",time.rows[0].now);
     
    app.listen(config.port,()=>{
    console.log(`this server are runing port ${config.port}`);
    
})
} catch(error) {
    console.error("Server startup error:", error);
    process.exit(1)

}
}
main_server()
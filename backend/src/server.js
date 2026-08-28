
import express from "express"
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;


// Middleware. This middleware parses JSON bodies: req.body
app.use(express.json()); 
app.use(rateLimiter)


// Our simple custom middleware, to get the request method and request url printed in log, for each request.
app.use((req, res, next) => {
    console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
    next();
}
);



app.use("/api/notes", notesRoutes);

// Connect DB called here, first connect to DB, THEN application start! this is the correct method.
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on Port:", PORT);
    });
});


// mongodb+srv://saadaitech_db_user:KG6o1VBf5Rfh2q5B@cluster0.iytmxd7.mongodb.net/?appName=Cluster0
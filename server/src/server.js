require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const supabase = require("./config/supabase");

const app = express();

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

// Body parser
app.use(express.json({ limit: "20kb" }));


app.get("/",(req,res)=>{
    res.json({
        success: true,
        message:"PhishGuard APL is runnig!"
    })
})


// Health check API
app.get("/api/health", async(req, res) => {
   try{
    const {error} = await supabase
    .from("health_check")
    .select("id")
    .limit(1)

    if(error && error.code !== "42P01"){
        throw error;
    }

    res.json({
        success: true,
        api: "healthy",
        database: error ? "cnnection, but health_check table is not created yet": "connected",
    });
   }catch (error){
    console.error("database health check failed:", error.message);

    res.status(500).json({
        success: false,
        api: "healthy",
        database: " connection failed",
        message: error.message,
    })
   }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

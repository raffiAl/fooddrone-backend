import "dotenv/config";
import express from "express";
import cors from "cors";
import { supabase } from "./supabaseClient.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "OK",
    service: "FoodDrone Backend API",
  });
});

// Endpoint tes koneksi query ke database Supabase
app.get("/api/health-db", async (req, res) => {
  const { data, error } = await supabase
    .from("fleet_drones") // ganti dengan salah satu nama tabel di database Anda
    .select("id")
    .limit(1);

  if (error) {
    return res.status(500).json({ status: "ERROR", message: error.message });
  }

  res.json({ status: "CONNECTED", sampleData: data });
});

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server lokal berjalan di http://localhost:${PORT}`);
  });
}

export default app;

import dotenv from "dotenv";
import app from "./src/app.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

// Jalankan app.listen hanya saat berjalan di lokal (bukan di environment Vercel)
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server lokal berjalan di http://localhost:${PORT}`);
  });
}

// Wajib di-export agar Vercel bisa mengeksekusinya sebagai Serverless Function
export default app;

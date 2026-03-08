import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

if (!API_KEY) {
    console.error("❌ OPENWEATHER_API_KEY missing in .env");
    process.exit(1);
}

app.use(express.static("public"));

// In-memory storage
let searchHistory = [];
const cache = new Map();

/* ---------- Helper: Weather Suggestion ---------- */
function getSuggestion(temp, desc) {
    desc = desc.toLowerCase();

    if (desc.includes("rain")) return "☔ Rain expected. Carry an umbrella.";
    if (desc.includes("storm")) return "⛈ Stormy weather. Stay indoors if possible.";
    if (temp > 35) return "🔥 Very hot today. Stay hydrated.";
    if (temp < 15) return "🧥 Cold weather. Wear warm clothes.";
    return "🌤 Sky is looking good. Have a great day!";
}

/* =====================
   WEATHER API
===================== */
app.get("/api/weather", async (req, res) => {
    const city = req.query.city?.trim();

    if (!city) {
        return res.status(400).json({ error: "City required" });
    }

    const cacheKey = city.toLowerCase();

    // Cache (60 seconds)
    if (cache.has(cacheKey)) {
        const cached = cache.get(cacheKey);
        if (Date.now() - cached.time < 60000) {
            console.log("⚡ Serving from cache:", city);
            return res.json(cached.data);
        }
    }

    try {
        // 1. Geocoding
        const geoRes = await fetch(
            `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`
        );
        const geo = await geoRes.json();

        if (!geo || geo.length === 0) {
            return res.status(404).json({ error: "City not found" });
        }

        const { lat, lon, name } = geo[0];

        // 2. Current Weather
        const wRes = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        const w = await wRes.json();

        if (!w.main || !w.weather) {
            return res.status(500).json({ error: "Invalid weather response" });
        }

        const weatherData = {
            city: name,
            lat,
            lon,
            temp: w.main.temp,
            feels_like: w.main.feels_like,
            humidity: w.main.humidity,
            pressure: w.main.pressure,
            visibility: w.visibility,
            description: w.weather[0].description,
            dt: w.dt,
            timezone: w.timezone,
            suggestion: getSuggestion(w.main.temp, w.weather[0].description)
        };

        // History (last 5 unique)
        searchHistory = [name, ...searchHistory.filter(c => c !== name)].slice(0, 5);

        // Cache save
        cache.set(cacheKey, { time: Date.now(), data: weatherData });

        res.json(weatherData);

    } catch (err) {
        console.error("Server error:", err);
        res.status(500).json({ error: "Server Error" });
    }
});

/* =====================
   HISTORY API
===================== */
app.get("/api/history", (req, res) => {
    res.json(searchHistory);
});

/* =====================
   FORECAST API
===================== */
app.get("/api/forecast", async (req, res) => {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
        return res.status(400).json({ error: "lat & lon required" });
    }

    try {
        const fRes = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        const fData = await fRes.json();
        res.json(fData);
    } catch (err) {
        console.error("Forecast error:", err);
        res.status(500).json({ error: "Forecast fetch failed" });
    }
});

/* =====================
   START SERVER
===================== */
app.listen(PORT, () => {
    console.log(`✅ Dynamic Server running at http://localhost:${PORT}`);
});

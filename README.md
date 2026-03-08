# 🌦️ Live Dynamic Weather Forecast App

A professional, full-stack weather application built with **Node.js**, **Express**, and **OpenWeather API**. This app features a modern glassmorphism UI, server-side data caching, and a dynamic search history.

![Project Preview](public/2148933766.jpg)

## 🚀 Features
* **Real-time Weather:** Fetches current conditions including temperature, humidity, pressure, and visibility.
* **5-Day Forecast:** Dynamic 5-day outlook and hourly forecast for the current day.
* **Smart Suggestions:** Server-side logic provides personalized clothing and activity tips based on the weather.
* **Global Time Sync:** Automatically calculates and displays the exact local time for any searched city.
* **Search History:** Remembers your last 5 searches using a server-side state.
* **Performance Caching:** Implements a 60-second server-side cache to reduce API calls and improve speed.
* **Responsive Design:** Fully optimized for mobile, tablet, and desktop views.

## 🛠️ Tech Stack
* **Frontend:** HTML5, CSS3 (Glassmorphism), JavaScript (jQuery), Bootstrap 5.
* **Backend:** Node.js, Express.js.
* **API:** OpenWeatherMap (Current & Forecast).

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/ashwinikurakula0-sys/weather-forecast-app.git](https://github.com/ashwinikurakula0-sys/weather-forecast-app.git)
   cd weather-forecast-app
   
**2.Install dependencies**:
     npm install
    
**3.Set up Environment Variables**
    OPENWEATHER_API_KEY=your_api_key_here
    (Note: The .env file is ignored by Git for security.)

**Start the server**
    node server.js
    The app will be running at http://localhost:3000.

**🛡️ Security**
This project uses a .gitignore file to ensure that sensitive information like API keys (.env) and heavy dependency folders (node_modules) are never uploaded to the public repository.
**📄 License**
This project is open-source and available under the MIT License.
---

### How to add this to your GitHub
Once you have saved the file, follow these steps in your terminal to update your repository:

1.  **Stage the new file:**
    `git add README.md`
2.  **Commit the change:**
    `git commit -m "Added professional README file"`
3.  **Push to GitHub:**
    `git push origin main`



**Would you like me to help you create a `.env.example` file so other developers know exactly which keys they need to provide?**

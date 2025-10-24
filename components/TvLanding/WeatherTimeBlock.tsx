'use client'

import { useState, useEffect } from "react";

type WeatherData = {
    temp: number;
    icon: string;
};
//ref: https://claude.ai/share/44d2cb66-52f5-4dfe-8878-0918a9732462
export const Weather = ({ useVw }: {
    useVw: boolean
}) => {
    const [weather, setWeather] = useState<WeatherData | null>(null);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const apiKey = process.env.NEXT_PUBLIC_OPEN_WEATHER_API_KEY;
                const city = "port alberni"
                const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
                const res = await fetch(url);
                if (!res.ok) {
                    throw new Error('Failed to fetch weather data');
                }
                const data = await res.json();
                const finalRes = {
                    temp: data.main.temp,
                    icon: data.weather[0].icon,
                }
                setWeather(finalRes);
            } catch (err) {
                console.error('Error fetching weather:', err);
            }
        }
        fetchWeather();
    }, []);

    if (!weather) return <p>Loading...</p>;

    return (
        <div className={`flex flex-row text-white items-center gap-[0.55vw]`}>
            <p className={`text-[1.55vw]`}>{Math.round(weather.temp)}°C</p>
            {/* <img
                className={`h-auto w-[1.875vw]`}
                src={`http://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                alt="Weather icon"
            /> */}
        </div>
    )
}

export const Clock = ({ useVw }: {
    useVw: boolean
}) => {

    //ref: https://chatgpt.com/share/6815204e-6d84-800c-9dd6-eb5a2d05378a
    const [time, setTime] = useState<string>("")
    const [date, setDate] = useState<string>("")

    useEffect(() => {
        const updateTime = () => {
            const now = new Date()
            const time = now.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
            }) // Removes the space between time and AM/PM
            const date = now.toLocaleDateString('en-US', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            })
            setTime(time)
            setDate(date);
        }
        updateTime()
        const interval = setInterval(updateTime, 1000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className={`flex flex-col text-white text-center gap-[0.175vw]`}>
            <p className={`font-[800] text-[1.75vw]`}>
                {time}
            </p>
            <p className={`text-[1vw]`}>
                {date}
            </p>
        </div>
    )

}

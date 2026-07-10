"use client";

import { FiThermometer, FiDroplet, FiCloudRain, FiWind } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { RainfallBarChart } from "@/components/charts/RainfallBarChart";
import { weatherWeekly } from "@/lib/mockData";

const forecast = [
  { day: "Mon", icon: "🌦️", high: 29, low: 22 },
  { day: "Tue", icon: "☀️", high: 30, low: 23 },
  { day: "Wed", icon: "🌧️", high: 28, low: 22 },
  { day: "Thu", icon: "⛈️", high: 27, low: 21 },
  { day: "Fri", icon: "🌤️", high: 29, low: 22 },
];

export default function WeatherPage() {
  return (
    <div>
      <SectionHeader title="Weather Analysis" subtitle="Pitigala Sri Lanka Estate · Galle District" />
      <DemoDataBanner note="Weather figures are sample values. Connect Open-Meteo / NASA POWER API for live data." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Temperature" value="29.2°C" delta="Feels like 31.4°C" icon={FiThermometer} tone="gold" />
        <StatCard label="Humidity" value="78%" delta="High — favors fungal spread" trend="up" icon={FiDroplet} tone="info" />
        <StatCard label="Rainfall (7d)" value="112 mm" delta="+24mm vs last week" trend="up" icon={FiCloudRain} tone="tea" />
        <StatCard label="Wind Speed" value="13 km/h" delta="Dominant SW" icon={FiWind} tone="danger" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">Temperature Trend</h3>
              <p className="text-sm text-foreground-muted">Daily max / min (°C), last 7 days</p>
            </div>
          </CardHeader>
          <CardBody>
            <TrendLineChart
              labels={weatherWeekly.labels}
              series={[
                { label: "Max Temp", data: weatherWeekly.tempMax, hue: "orange" },
                { label: "Min Temp", data: weatherWeekly.tempMin, hue: "blue" },
              ]}
              unit="°C"
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">Rainfall</h3>
              <p className="text-sm text-foreground-muted">Daily rainfall (mm), last 7 days</p>
            </div>
          </CardHeader>
          <CardBody>
            <RainfallBarChart labels={weatherWeekly.labels} data={weatherWeekly.rainfall} />
          </CardBody>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">Relative Humidity</h3>
              <p className="text-sm text-foreground-muted">Daily average (%), last 7 days</p>
            </div>
          </CardHeader>
          <CardBody>
            <TrendLineChart labels={weatherWeekly.labels} series={[{ label: "Humidity", data: weatherWeekly.humidity, hue: "aqua", fill: true }]} unit="%" />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">5-Day Forecast</h3>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-5 gap-2 text-center">
              {forecast.map((f) => (
                <div key={f.day} className="rounded-xl bg-surface-muted p-3">
                  <p className="text-xs font-semibold text-foreground-muted">{f.day}</p>
                  <p className="my-2 text-2xl">{f.icon}</p>
                  <p className="text-sm font-semibold text-foreground">{f.high}°</p>
                  <p className="text-xs text-foreground-muted">{f.low}°</p>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

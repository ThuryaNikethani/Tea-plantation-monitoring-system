"use client";

import { useTranslation } from "react-i18next";
import { FiThermometer, FiDroplet, FiCloudRain, FiWind } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { RainfallBarChart } from "@/components/charts/RainfallBarChart";
import { weatherWeekly } from "@/lib/mockData";
import { usePageTitle } from "@/lib/usePageTitle";

const forecast = [
  { day: "Mon", icon: "🌦️", high: 29, low: 22 },
  { day: "Tue", icon: "☀️", high: 30, low: 23 },
  { day: "Wed", icon: "🌧️", high: 28, low: 22 },
  { day: "Thu", icon: "⛈️", high: 27, low: 21 },
  { day: "Fri", icon: "🌤️", high: 29, low: 22 },
];

export default function WeatherPage() {
  const { t } = useTranslation();
  usePageTitle(t("weather.title"));
  return (
    <div>
      <SectionHeader title={t("weather.title")} subtitle={t("weather.subtitle")} />
      <DemoDataBanner note={t("weather.demoNote") ?? undefined} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("weather.temperature")} value="29.2°C" delta={t("weather.feelsLike")} icon={FiThermometer} tone="gold" />
        <StatCard label={t("weather.humidity")} value="78%" delta={t("weather.humidityDelta")} trend="up" icon={FiDroplet} tone="info" />
        <StatCard label={t("weather.rainfall7d")} value="112 mm" delta={t("weather.rainfallDelta")} trend="up" icon={FiCloudRain} tone="tea" />
        <StatCard label={t("weather.windSpeed")} value="13 km/h" delta={t("weather.windDelta")} icon={FiWind} tone="danger" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">{t("weather.temperatureTrend")}</h3>
              <p className="text-sm text-foreground-muted">{t("weather.temperatureTrendSubtitle")}</p>
            </div>
          </CardHeader>
          <CardBody>
            <TrendLineChart
              labels={weatherWeekly.labels}
              series={[
                { label: t("weather.maxTemp"), data: weatherWeekly.tempMax, hue: "orange" },
                { label: t("weather.minTemp"), data: weatherWeekly.tempMin, hue: "blue" },
              ]}
              unit="°C"
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">{t("weather.rainfallTitle")}</h3>
              <p className="text-sm text-foreground-muted">{t("weather.rainfallSubtitle")}</p>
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
              <h3 className="font-semibold text-foreground">{t("weather.humidityTitle")}</h3>
              <p className="text-sm text-foreground-muted">{t("weather.humiditySubtitle")}</p>
            </div>
          </CardHeader>
          <CardBody>
            <TrendLineChart labels={weatherWeekly.labels} series={[{ label: t("weather.humiditySeriesLabel"), data: weatherWeekly.humidity, hue: "aqua", fill: true }]} unit="%" />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("weather.forecast")}</h3>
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

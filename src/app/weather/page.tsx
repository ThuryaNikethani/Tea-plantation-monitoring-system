"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { FiThermometer, FiDroplet, FiCloudRain, FiWind, FiLoader, FiAlertCircle } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { RainfallBarChart } from "@/components/charts/RainfallBarChart";
import { regions } from "@/lib/mockData";
import { usePageTitle } from "@/lib/usePageTitle";
import { fetchWeatherSnapshot, compassDirection, weatherEmoji, type WeatherSnapshot } from "@/lib/weatherApi";

const PITIGALA = regions.find((r) => r.id === "pitigala")!;

export default function WeatherPage() {
  const { t } = useTranslation();
  usePageTitle(t("weather.title"));
  const [snapshot, setSnapshot] = useState<WeatherSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchWeatherSnapshot(PITIGALA.lat, PITIGALA.lng)
      .then((data) => {
        if (!cancelled) setSnapshot(data);
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          toast.error(t("weather.loadFailed"));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fetch once on mount only, not on language switch
  }, []);

  if (loading) {
    return (
      <div>
        <SectionHeader title={t("weather.title")} subtitle={t("weather.subtitle")} />
        <div className="flex h-64 flex-col items-center justify-center gap-2 text-foreground-muted">
          <FiLoader className="animate-spin text-tea-500" size={28} />
          <p className="text-sm">{t("weather.loadingLive")}</p>
        </div>
      </div>
    );
  }

  if (error || !snapshot) {
    return (
      <div>
        <SectionHeader title={t("weather.title")} subtitle={t("weather.subtitle")} />
        <Card>
          <CardBody className="flex flex-col items-center gap-2 py-10 text-center text-foreground-muted">
            <FiAlertCircle size={28} />
            <p className="text-sm">{t("weather.loadFailed")}</p>
          </CardBody>
        </Card>
      </div>
    );
  }

  const humidityHigh = snapshot.humidity >= 75;
  const rainfallUp = snapshot.rainfallDeltaVsPriorWeek > 0;
  const rainfallDeltaText = `${rainfallUp ? "+" : ""}${snapshot.rainfallDeltaVsPriorWeek}mm`;

  return (
    <div>
      <SectionHeader title={t("weather.title")} subtitle={t("weather.subtitle")} />
      <p className="mb-5 text-xs text-foreground-muted">{t("weather.liveDataNote")}</p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("weather.temperature")}
          value={`${snapshot.temperature}°C`}
          delta={t("weather.feelsLike", { temp: snapshot.feelsLike })}
          icon={FiThermometer}
          tone="gold"
        />
        <StatCard
          label={t("weather.humidity")}
          value={`${snapshot.humidity}%`}
          delta={humidityHigh ? t("weather.humidityDelta") : t("weather.humidityNormal")}
          trend={humidityHigh ? "up" : "flat"}
          icon={FiDroplet}
          tone="info"
        />
        <StatCard
          label={t("weather.rainfall7d")}
          value={`${snapshot.rainfall7d} mm`}
          delta={t("weather.rainfallDelta", { delta: rainfallDeltaText })}
          trend={rainfallUp ? "up" : snapshot.rainfallDeltaVsPriorWeek < 0 ? "down" : "flat"}
          icon={FiCloudRain}
          tone="tea"
        />
        <StatCard
          label={t("weather.windSpeed")}
          value={`${snapshot.windSpeed} km/h`}
          delta={t("weather.windDelta", { direction: compassDirection(snapshot.windDirection) })}
          icon={FiWind}
          tone="danger"
        />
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
              labels={snapshot.weekly.labels}
              series={[
                { label: t("weather.maxTemp"), data: snapshot.weekly.tempMax, hue: "orange" },
                { label: t("weather.minTemp"), data: snapshot.weekly.tempMin, hue: "blue" },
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
            <RainfallBarChart labels={snapshot.weekly.labels} data={snapshot.weekly.rainfall} />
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
            <TrendLineChart
              labels={snapshot.weekly.labels}
              series={[{ label: t("weather.humiditySeriesLabel"), data: snapshot.weekly.humidity, hue: "aqua", fill: true }]}
              unit="%"
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("weather.forecast")}</h3>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-5 gap-2 text-center">
              {snapshot.forecast.map((f, i) => (
                <div key={`${f.day}-${i}`} className="rounded-xl bg-surface-muted p-3">
                  <p className="text-xs font-semibold text-foreground-muted">{f.day}</p>
                  <p className="my-2 text-2xl">{weatherEmoji(f.weatherCode)}</p>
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

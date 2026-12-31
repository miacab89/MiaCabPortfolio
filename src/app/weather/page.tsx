import { ProjectSection } from "../components/ProjectSection";

export default function Weather() {
  return (
    <ProjectSection
      title="Weather Dashboard"
      summary="Share your location or search for a city or zip code to get a five-day forecast with temperature, humidity and conditions."
      tech={["JavaScript", "jQuery", "Bootstrap", "the OpenWeather API"]}
      liveUrl="https://miacab89.github.io/WeatherAPI/"
      frameHeight="h-[800px] sm:h-[540px]"
      allow="geolocation"
      repoUrl="https://github.com/miacab89/WeatherAPI"
    />
  );
}

import { ProjectSection } from "../components/ProjectSection";

export default function Finance() {
  return (
    <ProjectSection
      title="Trident Stock Trading App"
      summary="Look up a stock ticker to see its latest daily prices and a chart of its last seven closing prices. Your searched tickers are saved for next time."
      tech={["React", "Chart.js", "Node.js", "MongoDB", "the Alpha Vantage API"]}
      liveUrl="https://finance-app-drab-iota.vercel.app"
    />
  );
}

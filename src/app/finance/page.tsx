import { ProjectSection } from "../components/ProjectSection";

export default function Finance() {
  return (
    <ProjectSection
      title="Trident Finance"
      summary="Search by company name or ticker symbol to see a stock's latest daily prices and a chart of its last seven closing prices. Your searched tickers are saved for next time."
      tech={["React", "Chart.js", "Node.js", "MongoDB", "the Alpha Vantage API"]}
      liveUrl="https://finance-app-drab-iota.vercel.app"
      frameHeight="h-[1300px] sm:h-[1180px] lg:h-[1040px]"
    />
  );
}

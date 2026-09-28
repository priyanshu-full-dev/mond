import LatestEvents from "@/components/LatestEvents";
import SportsTabs from "@/components/SportsTabs";

function Dashboard() {

  return (
      <div className="home-page main-home-page">
      <div className="center-container">
        <LatestEvents />
        <SportsTabs />
      </div>
    </div>
  )
}

export default Dashboard

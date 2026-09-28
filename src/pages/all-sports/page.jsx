"use client";
import SportsTabs from "@/components/SportsTabs";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function AllSportPage() {
  const { sportId } = useParams();
  const [sId, setSId] = useState(sportId);

  useEffect(() => {
    if (!sId && !sId?.length > 0) {
      // update logic here
      // notFound();
    } else {
      setSId(sportId);
    }
  }, [sportId]);

  return (
    <div className="home-page">
      <div className="center-container">
        <SportsTabs id={sId} />
      </div>
    </div>
  );
}

import React from "react";
import CardSection from "./CardSection";
import { Col, Row } from "react-bootstrap";

const AndarBahar = ({ data, onSelect, bookBet }) => {
  const andarCards = data?.child?.filter((item) => item.nat.includes("Andar"));

  const baharCards = data?.child?.filter((item) => item.nat.includes("Bahar"));
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const result = {
    ander: [],
    bhar: [],
  };

  data?.card?.split(",")?.forEach((card, index) => {
    if (index % 2 === 0) {
      result.bhar.push(card);
    } else {
      result.ander.push(card);
    }
  });
  return (
    <div className="andar-bahar-main">
      <CardSection
        data={data}
        title="Andar"
        cards={andarCards}
        bgColor="#F99C9C"
        borderColor="red"
        isSuspend={
          data?.sub?.[0]?.gstatus === "SUSPENDED" ||
          result?.ander?.length > result?.bhar?.length > 0
        }
        isAD={true}
        onSelect={(card) => {
          const selectedCard = data?.sub?.find(
            (item) => item?.subtype === card?.subtype
          );
          onSelect(
            {
              ...selectedCard,
              nat: `${card?.nat}/${selectedCard?.sid}`,
              subId: card?.sid,
              otype: "andar",
            },
            data
          );
        }}
        spotsData={spotsData}
      />

      <CardSection
        data={data}
        title="Bahar"
        cards={baharCards}
        bgColor="#FAE385"
        borderColor="orange"
        isSuspend={data?.sub?.[0]?.gstatus === "SUSPENDED"}
        isAD={true}
        onSelect={(card) => {
          const selectedCard = data?.sub?.find(
            (item) => item?.subtype === card?.subtype
          );
          onSelect(
            {
              ...selectedCard,
              nat: `${card?.nat}/${selectedCard?.sid}`,
              subId: card?.sid,
              otype: "bahar",
            },
            data
          );
        }}
        spotsData={spotsData}
      />
    </div>
  );
};
export default AndarBahar;

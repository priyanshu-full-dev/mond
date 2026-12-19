import React, { useEffect, useState } from "react";
import CardSection from "./CardSection";
import { Col, Row } from "react-bootstrap";

const ThreeCardJ = ({ data, onSelect, bookBet }) => {
  const [selected, setSelected] = useState(null);

  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const ranks = [
    "A",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K",
  ];

  const andarCards = ranks.map((rank) => ({
    rank,
    back: false,
    value: 0,
  }));
  const findBet = (name) => {
    const item = data?.sub?.find((item) => item?.nat === name);
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };

  return (
    <div className="andar-bahar-main three-card-j-main">
      <CardSection
        title="Yes"
        cards={andarCards}
        bgColor="#72BBEF"
        borderColor="#72BBEF"
        isSuspend={findBet("Yes")?.gstatus === "SUSPENDED"}
        odd={findBet("Yes")?.b}
        onSelect={(card) => {
          let selectedValue = selected?.value ?? [];

          if (selected?.type === "Yes") {
            const index = selectedValue?.findIndex(
              (item) => item === card?.rank
            );
            if (index > -1) {
              selectedValue.splice(index, 1);
            } else if (selectedValue?.length !== 3) {
              selectedValue.push(card?.rank);
            }
          } else {
            selectedValue = [];
            selectedValue.push(card?.rank);
          }

          const isSelectFinish = selectedValue?.length === 3;
          const selectedData = {
            value: selectedValue,
            type: "Yes",
            clear: () => setSelected(null),
          };
          setSelected(selectedData);
          if (isSelectFinish) {
            const selectedCard = findBet("Yes");
            onSelect(
              {
                ...selectedCard,
                nat: `${selectedCard?.nat} - ${selectedData?.value
                  ?.join()
                  ?.replaceAll(",", "")}`,
                otype: "back",
              },
              data,
              null,
              selected
            );
          }
        }}
        spotsData={spotsData}
        selected={selected?.type === "Yes" ? selected?.value : []}
      />

      <CardSection
        title="No"
        cards={andarCards}
        bgColor="#f994ba"
        borderColor="#f994ba"
        isSuspend={findBet("No")?.gstatus === "SUSPENDED"}
        odd={findBet("No")?.b}
        onSelect={(card) => {
          let selectedValue = selected?.value ?? [];
          if (selected?.type === "No") {
            const index = selectedValue?.findIndex(
              (item) => item === card?.rank
            );
            if (index > -1) {
              selectedValue.splice(index, 1);
            } else if (selectedValue?.length !== 3) {
              selectedValue.push(card?.rank);
            }
          } else {
            selectedValue = [];
            selectedValue.push(card?.rank);
          }
          const isSelectFinish = selectedValue?.length === 3;
          const selectedData = {
            value: selectedValue,
            type: "No",
            clear: () => setSelected(null),
          };
          setSelected(selectedData);
          if (isSelectFinish) {
            const selectedCard = findBet("No");
            onSelect(
              {
                ...selectedCard,
                nat: `${selectedCard?.nat} - ${selectedData?.value
                  ?.join()
                  ?.replaceAll(",", "")}`,
                otype: "lay",
                l: selectedCard.b,
              },
              data,
              null,
              selected
            );
          }
        }}
        spotsData={spotsData}
        selected={selected?.type === "No" ? selected?.value : []}
      />
    </div>
  );
};
export default ThreeCardJ;

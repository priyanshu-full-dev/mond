import React from "react";
import "./casino-bottom-result.css";

const DoliDana = ({ data }) => {
  const rdescParts = (data?.rdesc || "").split("#").filter(Boolean);
  const cards = data?.card?.split(",").filter(Boolean) || [];

  const isShortFormat = rdescParts.length === 2;

  // Standard format
  const turn = rdescParts[0] ?? "-";
  const anyPair = rdescParts[1] ?? "-";
  const particularPair = rdescParts[2] ?? "-";
  const sumTotal = rdescParts[3] ?? "-";
  const oddEven = rdescParts[4] ?? "-";
  const lucky7 = rdescParts[5] ?? "-";

  return (
    <div className="doli-result-root">
      <div className="row mt-2 align-items-center">
        <div className="col-md-6 text-center">
          <div className="casino-result-cards">
            {cards.length > 0 &&
              cards.map((card, i) => (
                <img
                  key={"doli-result-" + card + "-" + i}
                  src={`/v91/static/front/img/dice${card}.png`}
                />
              ))}
          </div>
        </div>

        <div className="col-md-6">
          <div className="casino-result-desc">

            {/* Always show turn */}
            <div className="casino-result-desc-item">
              <div className="w-auto">Turn</div>
              <div className="w-auto">{turn}</div>
            </div>

            {/* Special short format → only show Turn + Win */}
            {isShortFormat ? (
              <div className="casino-result-desc-item">
                <div className="w-auto">Win</div>
                <div className="w-auto">{rdescParts[1]}</div>
              </div>
            ) : (
              <>
                <div className="casino-result-desc-item">
                  <div className="w-auto">Any Pair</div>
                  <div className="w-auto">{anyPair}</div>
                </div>

                <div className="casino-result-desc-item">
                  <div className="w-auto">Particular Pair</div>
                  <div className="w-auto">{particularPair}</div>
                </div>

                <div className="casino-result-desc-item">
                  <div className="w-auto">Sum Total</div>
                  <div className="w-auto">{sumTotal}</div>
                </div>

                <div className="casino-result-desc-item">
                  <div className="w-auto">Odd/Even</div>
                  <div className="w-auto">{oddEven}</div>
                </div>

                <div className="casino-result-desc-item">
                  <div className="w-auto">Lucky 7</div>
                  <div className="w-auto">{lucky7}</div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoliDana;
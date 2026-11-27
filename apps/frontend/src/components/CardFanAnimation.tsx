import "./CardFanAnimation.css";

const hand = ["12", "7", "3", "minus2"];

export default function CardFanAnimation() {
  return (
    <div className="opening-hand" aria-hidden="true">
      {hand.map((value) => (
        <span className="opening-card" key={value}>
          <img src={`/textures/card-${value}.png`} width="492" height="720" alt="" draggable={false} />
        </span>
      ))}
    </div>
  );
}

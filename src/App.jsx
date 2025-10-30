import { useState } from "react";
import Card from "./Conponents/Card";

const App = () => {
  // const [Cards, setCards] = useState([]);
  const Value = [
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
  const Shaps = ["Heart", "Diamond", "Club", "Spade"];
  let Combine = [];
  for (let V of Value) {
    for (let S of Shaps) {
      Combine.push(`${V} ${S}`);
    }
  }
  const Double = [...Combine, ...Combine];
  const GetRandomCard = () => {
    return Double[Math.floor(Math.random() * Combine.length)];
  };
   const [Cards, setCards] = useState(() =>
    Array.from({ length: 4 }, GetRandomCard)
  );

  
  const AddCard = () => {
    if (Cards.length >= Double.length) return window.alert("limit reach");
    setCards([...Cards, GetRandomCard()]);
  };
  let CardGroup = [];
  for (let i = 0; i < Cards.length; i += 9) {
    CardGroup.push(Cards.slice(i, i + 9));
  }
  return (
    <div className="container mx-auto p-3 space-y-6">
      <button
        className="px-6 py-3 bg-amber-500 text-white rounded-xl shadow-md "
        onClick={AddCard}
      >
        Add Card
      </button>
      <div className="grid md:grid-cols-2 gap-12  ">
        {CardGroup.map((group, i) => (
          <div className="grid gap-6 grid-cols-2 md:grid-cols-3 grid-rows-3  bg-amber-50" key={i}>
            {group.map((value, i) => (
              <Card key={i} value={value} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;

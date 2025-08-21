import React, { useState } from "react";

const categories = [
  {
    name: "KATEGORIA CIĘŻKA",
    fighters: [
      { place: 1, name: "Marcin Tybura", record: "27-9", org: "ufc.png" },
      { place: 2, name: "Arkadiusz Wrzosek", record: "6-1", org: "ksw.png" },
      { place: 3, name: "Marek Samociuk", record: "9-4", org: "ksw.png" },
      { place: 4, name: "Michał Andryszak", record: "28-11", org: "ksw.png" },
      { place: 5, name: "Szymon Bajor", record: "25-12", org: "fen.png" },
      { place: 6, name: "Łukasz Brzeski", record: "9-4", org: "ufc.png" },
      { place: 7, name: "Michał Kita", record: "22-16", org: "ksw.png" },
      { place: 8, name: "Adam Pałasz", record: "9-5", org: "fen.png" },
      { place: 9, name: "Filip Stawowy", record: "10-6", org: "fen.png" },
      { place: 10, name: "Marcin Sianos", record: "8-9", org: "fen.png" },
    ],
  },
  {
    name: "KATEGORIA PÓŁCIĘŻKA",
    fighters: [
      { place: 1, name: "Jan Błachowicz", record: "29-11", org: "ufc.png" },
      { place: 2, name: "Rafał Haratyk", record: "20-5", org: "ksw.png" },
      { place: 3, name: "Marcin Wójcik", record: "21-10", org: "ksw.png" },
      { place: 4, name: "Marcin Prachnio", record: "17-9", org: "ufc.png" },
      { place: 5, name: "Damian Piwowarczyk", record: "7-4", org: "ksw.png" },
      { place: 6, name: "Bartosz Leśko", record: "15-5", org: "ksw.png" },
      { place: 7, name: "Sergiusz Zając", record: "8-1", org: "fen.png" },
      { place: 8, name: "Maciej Różański", record: "15-6", org: "ksw.png" },
      { place: 9, name: "Marcin Łazarz", record: "15-16", org: "fen.png" },
      { place: 10, name: "Szymon Kołecki", record: "13-2", org: "ksw.png" },
    ],
  },
  {
    name: "KATEGORIA ŚREDNIA",
    fighters: [
      { place: 1, name: "Michał Oleksiejczuk", record: "20-9", org: "ufc.png" },
      { place: 2, name: "Piotr Kuberski", record: "16-1", org: "fen.png" },
      { place: 3, name: "Mamed Khalidov", record: "38-8-2", org: "ksw.png" },
      { place: 4, name: "Piotr Wawrzyniak", record: "14-6", org: "ksw.png" },
      { place: 5, name: "Krzysztof Jotko", record: "24-8", org: "bellator.png" },
      { place: 6, name: "Radosław Paczuski", record: "8-2", org: "ksw.png" },
      { place: 7, name: "Damian Janikowski", record: "9-9", org: "ksw.png" },
      { place: 8, name: "Tomasz Romanowski", record: "18-11", org: "ksw.png" },
      { place: 9, name: "Łukasz Dziudzia", record: "9-5", org: "fen.png" },
    ],
  },
  {
    name: "KATEGORIA PÓŁŚREDNIA",
    fighters: [
      { place: 1, name: "Adrian Bartosiński", record: "17-1", org: "ksw.png" },
      { place: 2, name: "Andrzej Grzebyk", record: "20-6", org: "ksw.png" },
      { place: 3, name: "Artur Szczepaniak", record: "13-3", org: "ksw.png" },
      { place: 4, name: "Tymoteusz Łopaczyk", record: "13-3", org: "fen.png" },
      { place: 5, name: "Igor Michaliszyn", record: "13-3", org: "ksw.png" },
      { place: 6, name: "Kacper Koziorzębski", record: "10-6", org: "ksw.png" },
      { place: 7, name: "Kamil Kraska", record: "13-3", org: "ksw.png" },
      { place: 8, name: "Mateusz Pawlik", record: "6-2", org: "fen.png" },
      { place: 9, name: "Wiktor Zalewski", record: "5-1", org: "fen.png" },
      { place: 10, name: "Wawrzyniec Bartnik", record: "5-1", org: "fen.png" },
    ],
  },
  {
    name: "KATEGORIA LEKKA",
    fighters: [
      { place: 1, name: "Mateusz Gamrot", record: "24-2", org: "ufc.png" },
      { place: 2, name: "Mateusz Rębecki", record: "19-1", org: "ufc.png" },
      { place: 3, name: "Marcin Held", record: "30-10", org: "bellator.png" },
      { place: 4, name: "Jakub Kaszuba", record: "10-0", org: "ksw.png" },
      { place: 5, name: "Roman Szymański", record: "18-7", org: "ksw.png" },
      { place: 6, name: "Damian Zępięć", record: "7-2", org: "fen.png" },
      { place: 7, name: "Marian Ziółkowski", record: "25-10", org: "ksw.png" },
      { place: 8, name: "Krystof Mendelwski", record: "13-7", org: "fen.png" },
      { place: 9, name: "Mateusz Makarowski", record: "13-7", org: "fen.png" },
    ],
  },
  {
    name: "KATEGORIA PIÓRKOWA",
    fighters: [
      { place: 1, name: "Robert Ruchała", record: "10-0", org: "ksw.png" },
      { place: 2, name: "Patryk Kaczmarczyk", record: "12-3", org: "ksw.png" },
      { place: 3, name: "Adam Soldaev", record: "15-4", org: "ksw.png" },
      { place: 4, name: "Paweł Polityło", record: "10-5", org: "ksw.png" },
      { place: 5, name: "Kacper Formela", record: "15-4", org: "fen.png" },
      { place: 6, name: "Piotr Kacprzak", record: "10-5", org: "fen.png" },
      { place: 7, name: "Damian Stasiak", record: "14-10", org: "ksw.png" },
      { place: 8, name: "Łukasz Charzewski", record: "10-3", org: "fen.png" },
      { place: 9, name: "Szymon Rakowicz", record: "7-4", org: "fen.png" },
      { place: 10, name: "Michał Domin", record: "7-4", org: "fen.png" },
    ],
  },
  {
    name: "KATEGORIA KOGUCIA",
    fighters: [
      { place: 1, name: "Sebastian Przybysz", record: "14-4", org: "ksw.png" },
      { place: 2, name: "Jan Cieplowski", record: "8-1", org: "fen.png" },
      { place: 3, name: "Kamil Szkaradek", record: "6-0", org: "fen.png" },
      { place: 4, name: "Mariusz Joniak", record: "12-6", org: "fen.png" },
      { place: 5, name: "Bartłomiej Wojciechowski", record: "7-0", org: "fen.png" },
      { place: 6, name: "Tobiasz Leś", record: "6-1", org: "fen.png" },
      { place: 7, name: "Michał Habor", record: "6-1", org: "fen.png" },
      { place: 8, name: "Kamil Giez", record: "5-1", org: "fen.png" },
      { place: 9, name: "Jakub Drozdzewicz", record: "4-0", org: "fen.png" },
      { place: 10, name: "Karol Durszlewicz", record: "4-0", org: "fen.png" },
    ],
  },
  {
    name: "RANKING P4P KOBIET",
    fighters: [
      { place: 1, name: "Karolina Kowalkiewicz", record: "16-9", org: "ufc.png" },
      { place: 2, name: "Paulina Wiśniewska", record: "6-0", org: "fen.png" },
      { place: 3, name: "Ewelina Woźniak", record: "8-2", org: "fen.png" },
      { place: 4, name: "Klaudia Syguła", record: "7-2", org: "fen.png" },
      { place: 5, name: "Wiktoria Czyżewska", record: "7-1", org: "fen.png" },
      { place: 6, name: "Karolina Wójcik", record: "12-5", org: "ksw.png" },
      { place: 7, name: "Adrianna Kreft", record: "6-1", org: "fen.png" },
      { place: 8, name: "Anita Bekus", record: "8-4", org: "ksw.png" },
      { place: 9, name: "Magdalena Czaban", record: "2-0", org: "fen.png" },
      { place: 10, name: "Małgorzata Tkocz", record: "2-1", org: "fen.png" },
    ],
  },
];

const Rankingi = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleCategory = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center text-white mb-8">
        Rankingi Polskich Zawodników MMA
      </h1>
      <div className="space-y-4">
        {categories.map((cat, idx) => (
          <div key={idx} className="bg-gray-900 rounded-lg shadow-lg overflow-hidden">
            <button
              onClick={() => toggleCategory(idx)}
              className="w-full text-left px-4 py-3 flex justify-between items-center bg-gray-800 hover:bg-gray-700 transition"
            >
              <span className="text-xl font-semibold text-red-500">{cat.name}</span>
              <span className="text-white text-2xl">
                {openIndex === idx ? "−" : "+"}
              </span>
            </button>
            {openIndex === idx && (
              <ul className="divide-y divide-gray-700">
                {cat.fighters.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between px-4 py-2 bg-gray-800 hover:bg-gray-700 transition"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-yellow-400 font-bold w-6">{f.place}</span>
                      <span className="text-white">{f.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-300 text-sm">{f.record}</span>
                      <img
                        src={`/${f.org}`}
                        alt={f.org}
                        className="w-6 h-6 object-contain"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rankingi;

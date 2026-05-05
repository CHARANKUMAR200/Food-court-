import React, { useState } from "react";
import "./WikiSearch.css";

function WikiSearch() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  const searchWiki = async () => {
    if (!search) return;

    try {
      const response = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${search}&format=json&origin=*`
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      setResults(data.query.search || []);
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Unable to fetch Wikipedia data. Check internet connection.");
    }
  };

  return (
    <div className="con">
      <h2>Foodcourt trainer</h2>

      <input className="input"
        type="text"
        placeholder="how to make food"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <br></br>

      <button className="button" onClick={searchWiki}>Search</button>

      <div className="result">
        {results.map((item) => (
          <div key={item.pageid}>
            <h3>{item.title}</h3>

            <p
              dangerouslySetInnerHTML={{ __html: item.snippet }}
            ></p>

            <a
              href={`https://en.wikipedia.org/?curid=${item.pageid}`}
              target="_blank"
              rel="noreferrer"
            >
              Read more
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WikiSearch;
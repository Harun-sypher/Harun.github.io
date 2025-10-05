import React, { useState } from "react";

function ListFilterer() {
  const items = [
    { id: 1, name: "ChatGPT :)", status: "active" },
    { id: 2, name: "Google", status: "inactive" },
    { id: 3, name: "Firefox", status: "active" },
    { id: 4, name: "Bing", status: "inactive" }
  ];

  const [filter, setFilter] = useState("active");

  const filteredItems = items.filter((item) => item.status === filter);

  return (
    <div>
      <h2>List Filtering</h2>

      <button onClick={() => setFilter("active")}>Show Active</button>
      <button onClick={() => setFilter("inactive")}>Show Inactive</button>

      <ul>
        {filteredItems.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListFilterer;

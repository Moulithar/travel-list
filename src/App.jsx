import { useState } from "react";

const intialItems = [
  {
    id: 1,
    description: "Passports",
    quantity: 2,
    packed: false,
  },
  {
    id: 2,
    description: "Socks",
    quantity: 12,
    packed: false,
  },
  {
    id: 3,
    description: "Charger",
    quantity: 1,
    packed: true,
  },
];

function Logo() {
  return <h1>🏝️ Far Away 🧳</h1>;
}

function Item({ item, onPack }) {
  return (
    <li>
      {" "}
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>{" "}
      <button onClick={() => onPack(item.id)}>
        {!item.packed ? "✅" : "❌"}
      </button>
    </li>
  );
}

function Form({ onAddItems }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleReset = () => {
    setDescription("");
    setQuantity("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddItems({
      description,
      quantity,
      packed: false,
    });
    handleReset();
  };

  return (
    <form
      className="add-form"
      onSubmit={handleSubmit}
      onKeyDown={(e) => e.key == "enter" && handleSubmit()}
    >
      <h3>What do you need for your 😍 trip?</h3>
      <select
        onChange={(e) => setQuantity(e.target.value)}
        defaultValue={quantity}
      >
        {Array.from({ length: 20 }, (_, i) => (
          <option value={i + 1} defaultValue={0} key={i}>
            {i + 1}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

function PackingList({ items, onPack }) {
  return (
    <div className="list">
      <ul className="">
        {items.map((item) => (
          <Item key={item.id} item={item} onPack={onPack} />
        ))}
      </ul>
    </div>
  );
}

function Stats({ items }) {
  const packed = items.filter((i) => i.packed).length;
  const total = items.length;
  return (
    <div className="stats">
      <em>
        You have {total} items on list. You have packed {packed} items on your
        list
      </em>
    </div>
  );
}

function App() {
  const [items, setItems] = useState(intialItems);
  const handlePackingToggle = (id) => {
    setItems(items.map((i) => (i.id == id ? { ...i, packed: !i.packed } : i)));
  };
  return (
    <>
      <Logo />
      <Form
        onAddItems={(item) =>
          setItems((items) => [
            ...items,
            { ...item, id: items.at(-1)?.id + 1 || new Date() },
          ])
        }
      />
      <PackingList items={items} onPack={(id) => handlePackingToggle(id)} />
      <Stats items={items} />
      {/* <pre>{JSON.stringify(items, null,2)}</pre> */}
    </>
  );
}

export default App;

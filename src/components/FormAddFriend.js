import { useState } from "react";

export default function FormAddFriend({ onAddFriend }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !image) return;
    const id = crypto.randomUUID();
    const newFriend = {
      name,
      image: `${image}?=${id}`,
      balance: 0,
      id,
    };
    onAddFriend(newFriend);
    setName("");
    setImage("https://i.pravatar.cc/48");
  }

  return (
    <div className="add-friend-form">
      <div className="form-group">
        <label className="form-label">🧚‍♀️ Friend Name</label>
        <input
          type="text"
          className="form-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />
      </div>
      <div className="form-group">
        <label className="form-label">🌅 Image URL</label>
        <input
          type="text"
          className="form-input"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Image URL"
        />
      </div>
      <button
        className="btn btn-primary"
        style={{ width: "100%" }}
        onClick={handleSubmit}
      >
        Add Friend
      </button>
    </div>
  );
}

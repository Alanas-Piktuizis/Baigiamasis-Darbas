import React, { useState } from "react";

export default function Home() {
  const [events, setEvents] = useState([]);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [image, setImage] = useState("");

  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !date) return;

    if (editId !== null) {
      
      setEvents((prev) =>
        prev.map((event) =>
          event.id === editId
            ? { ...event, title, date, description, address, image }
            : event
        )
      );
      setEditId(null);
    } else {
      
      const newEvent = {
        id: Date.now(),
        title,
        date,
        description,
        address,
        image,
      };

      setEvents([...events, newEvent]);
    }

    
    setTitle("");
    setDate("");
    setDescription("");
    setAddress("");
    setImage("");
  };

  const handleDelete = (id) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  const handleEdit = (event) => {
    setTitle(event.title);
    setDate(event.date);
    setDescription(event.description);
    setAddress(event.address);
    setImage(event.image);
    setEditId(event.id);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>
      <h1>Admin Events Panel</h1>

     
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button type="submit">
          {editId ? "Update Event" : "Add Event"}
        </button>
      </form>

      
      {events.map((event) => (
        <div
          key={event.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          {event.image && (
            <img
              src={event.image}
              alt={event.title}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
          )}

          <h3>{event.title}</h3>
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Description:</strong> {event.description}</p>
          <p><strong>Address:</strong> {event.address}</p>

          <button onClick={() => handleEdit(event)}>Edit</button>
          <button onClick={() => handleDelete(event.id)} style={{ marginLeft: "10px" }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
import { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [type, setType] = useState("bus");
  const [results, setResults] = useState([]);

  // Booking states
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showBooking, setShowBooking] = useState(false);

  const [totalSeats, setTotalSeats] = useState(1);
  const [passengers, setPassengers] = useState([
    { name: "", age: "", seat: "" },
  ]);

  const travelData = [
    ...Array.from({ length: 10 }, (_, i) => ({
      type: "bus",
      from: "Chennai",
      to: "Bangalore",
      time: `${6 + i}:00 AM`,
      price: 500 + i * 50,
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957",
    })),
  ];

  const handleSearch = () => {
    if (!from || !to) {
      alert("Please select both From and To");
      return;
    }

    const filtered = travelData.filter(
      (item) =>
        item.type === type &&
        item.from.toLowerCase() === from.toLowerCase() &&
        item.to.toLowerCase() === to.toLowerCase()
    );

    setResults(filtered);
  };

  // Handle seat count
  const handleSeatChange = (count) => {
    setTotalSeats(count);

    const newPassengers = Array.from({ length: count }, () => ({
      name: "",
      age: "",
      seat: "",
    }));

    setPassengers(newPassengers);
  };

  // Handle booking confirm
  const handleBooking = () => {
    for (let p of passengers) {
      if (!p.name || !p.age || !p.seat) {
        alert("Fill all passenger details ❌");
        return;
      }
    }

    alert("Booking Confirmed ✅");

    console.log("Passengers:", passengers);

    setShowBooking(false);
    setPassengers([{ name: "", age: "", seat: "" }]);
    setTotalSeats(1);
  };

  return (
    <div className="home-container">
      {/* HERO */}
      <div className="hero-section">
        <h1>Book Your Journey</h1>

        <div className="transport-tabs">
          <button
            className={type === "bus" ? "active-tab" : ""}
            onClick={() => setType("bus")}
          >
            Buses
          </button>

          <button
            className={type === "train" ? "active-tab" : ""}
            onClick={() => setType("train")}
          >
            Trains
          </button>

          <button
            className={type === "flight" ? "active-tab" : ""}
            onClick={() => setType("flight")}
          >
            Flights
          </button>
        </div>

        <div className="search-bar">
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            <option value="">From</option>
            <option>Chennai</option>
            <option>Bangalore</option>
            <option>Hyderabad</option>
          </select>

          <select value={to} onChange={(e) => setTo(e.target.value)}>
            <option value="">To</option>
            <option>Bangalore</option>
            <option>Hyderabad</option>
            <option>Chennai</option>
          </select>

          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>

      {/* RESULTS */}
      <div className="results">
        {results.map((item, index) => (
          <div key={index} className="result-card">
            <img src={item.image} alt="travel" className="result-image" />

            <h3>
              {item.from} → {item.to}
            </h3>
            <p>{item.time}</p>
            <p>₹{item.price}</p>

            <button
              className="book-btn"
              onClick={() => {
                setSelectedTrip(item);
                setShowBooking(true);
              }}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>

      {/* BOOKING MODAL */}
      {showBooking && selectedTrip && (
        <div className="booking-modal">
          <div className="booking-card">
            <h2>Confirm Booking</h2>

            <p>
              <b>
                {selectedTrip.from} → {selectedTrip.to}
              </b>
            </p>
            <p>{selectedTrip.time}</p>
            <p>₹{selectedTrip.price}</p>

            {/* Seat Count */}
            <select
              value={totalSeats}
              onChange={(e) =>
                handleSeatChange(Number(e.target.value))
              }
            >
              <option value={1}>1 Seat</option>
              <option value={2}>2 Seats</option>
              <option value={3}>3 Seats</option>
              <option value={4}>4 Seats</option>
            </select>

            {/* Passenger Inputs */}
            {passengers.map((p, index) => (
              <div key={index} className="passenger-box">
                <h4>Passenger {index + 1}</h4>

                <input
                  type="text"
                  placeholder="Name"
                  value={p.name}
                  onChange={(e) => {
                    const updated = [...passengers];
                    updated[index].name = e.target.value;
                    setPassengers(updated);
                  }}
                />

                <input
                  type="number"
                  placeholder="Age"
                  value={p.age}
                  onChange={(e) => {
                    const updated = [...passengers];
                    updated[index].age = e.target.value;
                    setPassengers(updated);
                  }}
                />

                <input
                  type="text"
                  placeholder="Seat No (A1, B2...)"
                  value={p.seat}
                  onChange={(e) => {
                    const updated = [...passengers];
                    updated[index].seat = e.target.value;
                    setPassengers(updated);
                  }}
                />
              </div>
            ))}

            <button onClick={handleBooking}>
              Confirm Booking
            </button>

            <button onClick={() => setShowBooking(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
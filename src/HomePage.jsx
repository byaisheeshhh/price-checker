import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    document.title = "Home";
  }, []);

  return (
    <div className="container">

      {/* HERO SECTION */}
      <div className="card" style={{ textAlign: "center" }}>
        <h1>💰 Price Checker </h1>
        <p style={{ marginTop: "10px" }}>
          A simple and powerful tool to calculate product prices and manage data efficiently.
        </p>

        <img
          src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c"
          alt="app preview"
          style={{
            width: "100%",
            maxHeight: "300px",
            objectFit: "cover",
            borderRadius: "10px",
            marginTop: "15px"
          }}
        />
      </div>
    </div>
  );
}
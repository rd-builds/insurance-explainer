import React from "react";

const Dashboard = () => {
  return (
    <div style={{ padding: "30px" }}>

      {/* HERO SECTION */}
      <div style={{ 
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  flexDirection: "column",
  marginBottom: "60px"
}}>

  <h1 className="title">
    Understand <br />
    Your Insurance, <br />
    <span className="highlight">Clearly.</span>
  </h1>

  <p style={{ color: "#aaa", marginTop: "15px", maxWidth: "500px" }}>
    We simplify complex insurance policies so you can make confident decisions.
  </p>

  <div style={{ marginTop: "25px", display: "flex", gap: "12px" }}>
    <button className="btn">Explore Your Policy →</button>
    <button className="btn" style={{ background: "#1e293b" }}>
      Try Demo Policy
    </button>
  </div>



        {/* LEFT
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h1 className="title">
            Understand <br />
            Your Insurance, <br />
            <span className="highlight">Clearly.</span>
          </h1>

          <p style={{ color: "#aaa", marginTop: "15px", maxWidth: "420px" }}>
            We simplify complex insurance policies so you can make confident decisions.
          </p>

          <div style={{ marginTop: "25px", display: "flex", gap: "12px" }}>
            <button className="btn">Explore Your Policy →</button>
            <button className="btn" style={{ background: "#1e293b" }}>
              Try Demo Policy
            </button>
          </div>
        </div>

        
      </div> */}
      </div> 

      {/* TOP CARDS */}
      <div className="grid">

        <div className="card">
          <h4 style={{ color: "#888" }}>Active Policy</h4>
          <h2 style={{ marginTop: "6px" }}>Health Secure Plus</h2>
        </div>

        <div className="card">
          <h4 style={{ color: "#888" }}>Sum Insured</h4>
          <h2 style={{ marginTop: "6px" }}>₹10,00,000</h2>
        </div>

        <div className="card">
          <h4 style={{ color: "#888" }}>Premium Paid</h4>
          <h2 style={{ marginTop: "6px" }}>₹12,450</h2>
        </div>

        <div className="card">
          <h4 style={{ color: "#888" }}>Coverage Score</h4>
          <h2 style={{ marginTop: "6px", color: "#22c55e" }}>78%</h2>
        </div>

      </div>

      {/* BOTTOM SECTION */}
      <div className="grid2">

        <div className="card">
          <h3 className="green">✔ What's Covered</h3>
          <p>Hospitalization</p>
          <p>Daycare Procedures</p>
          <p>ICU Charges</p>
        </div>

        <div className="card">
          <h3 className="red">✖ What's Not Covered</h3>
          <p>Pre-existing Diseases</p>
          <p>Cosmetic Treatments</p>
          <p>Self-inflicted Injuries</p>
        </div>

        <div className="card">
          <h3>Try a Scenario</h3>

          <button className="btn" style={{ marginTop: "10px" }}>
            Run Simulation
          </button>

          <div style={{ marginTop: "15px", fontSize: "14px", color: "#ccc" }}>
            <p>Total Bill: ₹2,00,000</p>
            <p>Insurance Covers: ₹1,60,000</p>
            <p>You Pay: ₹40,000</p>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
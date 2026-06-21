import Navbar from "../components/Navbar";

export default function Register() {
  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "90vh",
          background: "#0b1020",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <div
          style={{
            width: "400px",
            background: "#111827",
            padding: "40px",
            borderRadius: "20px"
          }}
        >
          <h1
            style={{
              color: "#00e5ff",
              textAlign: "center",
              marginBottom: "30px"
            }}
          >
            Register
          </h1>

          <input
            type="text"
            placeholder="Full Name"
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email"
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            style={inputStyle}
          />

          <button style={buttonStyle}>
            Create Account
          </button>
        </div>
      </div>
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "20px",
  borderRadius: "10px",
  border: "none",
  fontSize: "16px"
};

const buttonStyle = {
  width: "100%",
  padding: "15px",
  background: "#00e5ff",
  border: "none",
  borderRadius: "10px",
  fontSize: "18px",
  cursor: "pointer"
};
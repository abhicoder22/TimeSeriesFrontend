export default function SuccessRate({ rate }) {
    const color = rate > 95 ? "green" : rate > 80 ? "orange" : "red";
  
    return (
      <div style={{
        marginBottom: "20px",
        fontSize: "18px",
        fontWeight: "bold",
        color
      }}>
        Success Rate: {rate}%
      </div>
    );
  }
export default function RecordsTable({ records }) {
    return (
      <table style={{
        width: "100%",
        borderCollapse: "collapse"
      }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Cities</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, index) => (
            <tr key={index}>
              <td>{r.name}</td>
              <td>{r.cities}</td>
              <td>{new Date(r.timestamp).toLocaleTimeString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
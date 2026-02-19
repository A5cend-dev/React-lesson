function Hero({ data }) {
  return (
    <table className="hero">
      <thead>
        <tr>
          <th>Name</th>
          <th>Department</th>
          <th>Proficiency</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{data.Name}</td>
          <td>{data.Dept}</td>
          <td>{data.Proficiency}</td>
        </tr>
      </tbody>
    </table>
  );
}

export default Hero;

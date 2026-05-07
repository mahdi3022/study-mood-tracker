import StatisticLine from "./StatisticLine";

function Statistics({
  focused,
  tired,
  confused,
  total
}) {

  if (total === 0) {
    return <h2>No data collected yet</h2>;
  }

  return (
    <div>
      <h2>Statistics</h2>

      <StatisticLine
        label="Focused"
        value={focused}
      />

      <StatisticLine
        label="Tired"
        value={tired}
      />

      <StatisticLine
        label="Confused"
        value={confused}
      />

      <StatisticLine
        label="Total Feedback"
        value={total}
      />
    </div>
  );
}

export default Statistics;
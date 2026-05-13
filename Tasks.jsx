export default function Calendar() {
  const days = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();

  return (
    <div className="card wide">
      <h2>Calendar</h2>
      <div className="calendar">
        {[...Array(days)].map((_, i) => (
          <div key={i} className="day" onClick={() => alert(`Day ${i+1}`)}>
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}
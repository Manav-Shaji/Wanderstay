function EmptyState({ onReset }) {
  return (
    <div className="empty-state" role="status">
      <p className="eyebrow">A quiet corner</p>
      <h2>No hotels match your filters</h2>
      <p>Try changing a filter or reset them to see every stay again.</p>
      <button className="button button-primary" type="button" onClick={onReset}>
        Reset filters
      </button>
    </div>
  );
}

export default EmptyState;

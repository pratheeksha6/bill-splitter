export default function Friend({
  friend,
  isSelected,
  onFriendSelection,
  onDelete,
  onSettleUp,
  currencySymbol,
}) {
  return (
    <li className={`friend-item ${isSelected ? "selected" : ""}`}>
      <input
        type="checkbox"
        className="friend-checkbox"
        checked={isSelected}
        onChange={() => onFriendSelection(friend)}
      />
      <img src={friend.image} alt={friend.name} className="friend-avatar" />
      <div className="friend-info">
        <div className="friend-name">{friend.name}</div>
        {friend.balance < 0 && (
          <div className="friend-balance negative">
            You owe {currencySymbol}
            {Math.abs(friend.balance)}
          </div>
        )}
        {friend.balance > 0 && (
          <div className="friend-balance positive">
            Owes you {currencySymbol}
            {Math.abs(friend.balance)}
          </div>
        )}
        {friend.balance === 0 && (
          <div className="friend-balance neutral">Settled up</div>
        )}
      </div>
      <div className="friend-actions">
        {friend.balance !== 0 && (
          <button
            className="btn btn-success"
            onClick={() => onSettleUp(friend.id)}
          >
            Settle
          </button>
        )}
        <button className="btn btn-danger" onClick={() => onDelete(friend.id)}>
          ✕
        </button>
      </div>
    </li>
  );
}

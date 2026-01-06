export default function TransactionHistory({ history, currencySymbol }) {
  if (history.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-text">No transactions yet</div>
      </div>
    );
  }

  return (
    <div className="history-list">
      {history.map((transaction) => (
        <div
          key={transaction.id}
          className={`history-item ${
            transaction.type === "settlement" ? "settlement" : ""
          }`}
        >
          {transaction.type === "settlement" ? (
            <div>
              <div className="history-header">
                <div>
                  <div className="history-friend">
                    ✅ Settled with {transaction.friendName}
                  </div>
                  <div className="history-date">{transaction.date}</div>
                </div>
                <div className="history-amount" style={{ color: "#48bb78" }}>
                  {currencySymbol}
                  {transaction.amount}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="history-header">
                <div>
                  <div className="history-friend">
                    Bill with {transaction.friends}
                  </div>
                  <div className="history-date">{transaction.date}</div>
                </div>
                <div className="history-amount">
                  {currencySymbol}
                  {transaction.totalBill.toFixed(2)}
                </div>
              </div>
              <div className="history-details">
                <div className="history-row" style={{ fontWeight: "600" }}>
                  <span>Your share:</span>
                  <span>
                    {currencySymbol}
                    {transaction.yourShare.toFixed(2)}
                  </span>
                </div>
                {transaction.splits.map((split, idx) => (
                  <div key={idx} className="history-row">
                    <span>{split.friendName} share:</span>
                    <span>
                      {currencySymbol}
                      {split.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="history-divider"></div>
                <div style={{ fontSize: "0.8rem", color: "#a0aec0" }}>
                  Paid by: {transaction.paidBy}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

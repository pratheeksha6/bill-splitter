import { useState } from "react";

export default function FormSplitBill({
  selectedFriends,
  onSplitBill,
  onClearSelection,
  currencySymbol,
}) {
  const [bill, setBill] = useState("");
  const [whoIsPaying, setWhoIsPaying] = useState("user");
  const [splitMethod, setSplitMethod] = useState("equal");
  const [customSplits, setCustomSplits] = useState({});

  const totalBill = Number(bill) || 0;
  const numPeople = selectedFriends.length + 1;

  let splits = [];

  if (splitMethod === "equal") {
    const equalShare = totalBill / numPeople;
    splits = [
      { name: "You", amount: equalShare, isUser: true },
      ...selectedFriends.map((f) => ({
        name: f.name,
        friendId: f.id,
        amount: equalShare,
        isUser: false,
      })),
    ];
  } else {
    const yourAmount = Number(customSplits["user"]) || 0;
    splits = [
      { name: "You", amount: yourAmount, isUser: true },
      ...selectedFriends.map((f) => ({
        name: f.name,
        friendId: f.id,
        amount: Number(customSplits[f.id]) || 0,
        isUser: false,
      })),
    ];
  }

  function handleCustomSplitChange(id, value) {
    setCustomSplits((prev) => ({
      ...prev,
      [id]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || totalBill <= 0) return;

    const totalSplit = splits.reduce((sum, s) => sum + s.amount, 0);
    if (Math.abs(totalSplit - totalBill) > 0.01) {
      alert("The splits don't add up to the total bill!");
      return;
    }

    const yourShare = splits.find((s) => s.isUser).amount;
    const payerName =
      whoIsPaying === "user"
        ? "You"
        : selectedFriends.find((f) => f.id === whoIsPaying)?.name;

    const billDetails = {
      type: "bill",
      totalBill,
      friends: selectedFriends.map((f) => f.name).join(", "),
      yourShare,
      paidBy: payerName,
      splitMethod,
      splits: selectedFriends.map((friend) => {
        const friendSplit = splits.find((s) => s.friendId === friend.id);
        let balanceChange;

        if (whoIsPaying === "user") {
          balanceChange = friendSplit.amount;
        } else if (whoIsPaying === friend.id) {
          balanceChange = totalBill - friendSplit.amount;
        } else {
          balanceChange = -friendSplit.amount;
        }

        return {
          friendId: friend.id,
          friendName: friend.name,
          amount: friendSplit.amount,
          balanceChange,
        };
      }),
    };

    onSplitBill(billDetails);

    setBill("");
    setCustomSplits({});
    setSplitMethod("equal");
  }

  return (
    <div>
      <div className="card-header" style={{ marginBottom: "1rem" }}>
        <h2 className="card-title">Split Bill</h2>
        <button
          className="btn btn-secondary"
          onClick={onClearSelection}
          style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}
        >
          Clear Selection
        </button>
      </div>

      <div className="selected-friends-section">
        <div className="selected-friends-title">
          Splitting among {numPeople} people:
        </div>
        <div className="selected-friends-list">
          <div className="selected-friend-tag">You</div>
          {selectedFriends.map((f) => (
            <div key={f.id} className="selected-friend-tag">
              {f.name}
            </div>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">📊 Split Method</label>
        <select
          className="form-select"
          value={splitMethod}
          onChange={(e) => setSplitMethod(e.target.value)}
        >
          <option value="equal">Equal Split</option>
          <option value="custom">Custom Amounts</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">💰 Total Bill Amount</label>
        <input
          type="number"
          className="form-input"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
          placeholder="0.00"
        />
      </div>

      {splitMethod === "custom" && totalBill > 0 && (
        <div className="form-group">
          <label className="form-label">Enter individual amounts:</label>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontWeight: "600" }}>You:</span>
              <input
                type="number"
                className="form-input"
                style={{ width: "120px" }}
                value={customSplits["user"] || ""}
                onChange={(e) =>
                  handleCustomSplitChange("user", e.target.value)
                }
                placeholder="0.00"
              />
            </div>
            {selectedFriends.map((friend) => (
              <div
                key={friend.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontWeight: "600" }}>{friend.name}:</span>
                <input
                  type="number"
                  className="form-input"
                  style={{ width: "120px" }}
                  value={customSplits[friend.id] || ""}
                  onChange={(e) =>
                    handleCustomSplitChange(friend.id, e.target.value)
                  }
                  placeholder="0.00"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {totalBill > 0 && (
        <div className="split-preview">
          <div className="split-preview-title">Split Preview</div>
          <div className="split-items">
            {splits.map((split, idx) => (
              <div key={idx} className="split-item">
                <span className="split-item-name">{split.name}</span>
                <span className="split-item-amount">
                  {currencySymbol}
                  {split.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="form-group">
        <label className="form-label">💳 Who is paying the bill?</label>
        <select
          className="form-select"
          value={whoIsPaying}
          onChange={(e) => setWhoIsPaying(e.target.value)}
        >
          <option value="user">You</option>
          {selectedFriends.map((friend) => (
            <option key={friend.id} value={friend.id}>
              {friend.name}
            </option>
          ))}
        </select>
      </div>

      <button
        className="btn btn-primary"
        style={{ width: "100%" }}
        onClick={handleSubmit}
      >
        Split Bill
      </button>
    </div>
  );
}

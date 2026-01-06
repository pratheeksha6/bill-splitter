import { useState } from "react";
import "./App.css";
import { initialFriends } from "./data/initialFriends";
import FriendsList from "./components/FriendsList";
import FormAddFriend from "./components/FormAddFriend";
import FormSplitBill from "./components/FormSplitBill";
import TransactionHistory from "./components/TransactionHistory";

export default function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriends, setSelectedFriends] = useState([]);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const currencySymbol = "₹";

  function handleShowAddFriend() {
    setShowAddFriend((show) => !show);
  }

  function handleAddFriend(friend) {
    setFriends((friends) => [...friends, friend]);
    setShowAddFriend(false);
  }

  function handleFriendSelection(friend) {
    setSelectedFriends((current) => {
      const isSelected = current.some((f) => f.id === friend.id);
      if (isSelected) {
        return current.filter((f) => f.id !== friend.id);
      } else {
        return [...current, friend];
      }
    });
  }

  function handleSplitBill(billDetails) {
    setFriends((friends) =>
      friends.map((friend) => {
        const splitInfo = billDetails.splits.find(
          (s) => s.friendId === friend.id
        );
        if (splitInfo) {
          return {
            ...friend,
            balance: friend.balance + splitInfo.balanceChange,
          };
        }
        return friend;
      })
    );

    const transaction = {
      id: crypto.randomUUID(),
      date: new Date().toLocaleString(),
      ...billDetails,
    };

    setHistory((h) => [transaction, ...h]);
    setSelectedFriends([]);
  }

  function handleDeleteFriend(id) {
    setFriends((friends) => friends.filter((f) => f.id !== id));
    setSelectedFriends((current) => current.filter((f) => f.id !== id));
  }

  function handleSettleUp(friendId) {
    const friend = friends.find((f) => f.id === friendId);
    setFriends((friends) =>
      friends.map((f) => (f.id === friendId ? { ...f, balance: 0 } : f))
    );

    setHistory((h) => [
      {
        id: crypto.randomUUID(),
        date: new Date().toLocaleString(),
        type: "settlement",
        friendName: friend.name,
        amount: Math.abs(friend.balance),
      },
      ...h,
    ]);
  }

  function handleClearHistory() {
    setHistory([]);
  }

  const totalOwed = friends.reduce(
    (sum, f) => sum + (f.balance > 0 ? f.balance : 0),
    0
  );
  const totalOwe = friends.reduce(
    (sum, f) => sum + (f.balance < 0 ? Math.abs(f.balance) : 0),
    0
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="app-container">
        <header className="app-header">
          <h1>💸 Bill Splitter Pro</h1>
          <p>Split bills among multiple friends easily</p>
        </header>

        <div className="app-grid">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Friends</h2>
              <button className="btn btn-primary" onClick={handleShowAddFriend}>
                {showAddFriend ? "Close" : "+ Add Friend"}
              </button>
            </div>

            <div className="summary-cards">
              <div className="summary-card">
                <div className="summary-label">You are owed</div>
                <div className="summary-amount positive">
                  {currencySymbol}
                  {totalOwed}
                </div>
              </div>
              <div className="summary-card">
                <div className="summary-label">You owe</div>
                <div className="summary-amount negative">
                  {currencySymbol}
                  {totalOwe}
                </div>
              </div>
            </div>

            {showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} />}

            <FriendsList
              friends={friends}
              selectedFriends={selectedFriends}
              onFriendSelection={handleFriendSelection}
              onDelete={handleDeleteFriend}
              onSettleUp={handleSettleUp}
              currencySymbol={currencySymbol}
            />

            <button
              className="btn btn-secondary"
              style={{ width: "100%", marginBottom: "1rem" }}
              onClick={() => setShowHistory(!showHistory)}
            >
              {showHistory ? "Hide History" : "📜 View History"}
            </button>
          </div>

          <div className="card">
            {selectedFriends.length > 0 ? (
              <FormSplitBill
                selectedFriends={selectedFriends}
                onSplitBill={handleSplitBill}
                onClearSelection={() => setSelectedFriends([])}
                currencySymbol={currencySymbol}
              />
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">👈</div>
                <div className="empty-state-text">
                  Select friends to split a bill
                </div>
                <div className="empty-state-subtext">
                  Check the boxes next to friends names
                </div>
              </div>
            )}
          </div>
        </div>

        {showHistory && (
          <div className="card history-section">
            <div className="card-header">
              <h2 className="card-title">Transaction History</h2>
              {history.length > 0 && (
                <button className="btn btn-danger" onClick={handleClearHistory}>
                  Clear All
                </button>
              )}
            </div>
            {history.length > 0 ? (
              <TransactionHistory
                history={history}
                currencySymbol={currencySymbol}
              />
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">📝</div>
                <div className="empty-state-text">
                  No transaction history yet
                </div>
                <div className="empty-state-subtext">
                  Your bill splits and settlements will appear here
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

import Friend from "./Friend";

export default function FriendsList({
  friends,
  selectedFriends,
  onFriendSelection,
  onDelete,
  onSettleUp,
  currencySymbol,
}) {
  return (
    <ul className="friends-list">
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          isSelected={selectedFriends.some((f) => f.id === friend.id)}
          onFriendSelection={onFriendSelection}
          onDelete={onDelete}
          onSettleUp={onSettleUp}
          currencySymbol={currencySymbol}
        />
      ))}
    </ul>
  );
}

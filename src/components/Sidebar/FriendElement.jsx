export default function FriendElement({
  friend,
  onSelectFriend,
  onRemoveFriend,
  isSelected,
}) {
  return (
    <li className={`${isSelected ? "selected" : ""}`}>
      <img src={friend.image} alt="avatar" />
      <h3>{friend.name}</h3>

      {friend.balance === 0 && <p>You and {friend.name} are even</p>}
      {friend.balance > 0 && (
        <p className="green">
          {friend.name} owes you ${Math.abs(friend.balance)}
        </p>
      )}
      {friend.balance < 0 && (
        <p className="red">
          You owe {friend.name} ${Math.abs(friend.balance)}
        </p>
      )}
      {!isSelected ? (
        <button className="button" onClick={() => onSelectFriend(friend)}>
          Select
        </button>
      ) : (
        <button className="button" onClick={() => onRemoveFriend(friend)}>
          Close
        </button>
      )}
    </li>
  );
}

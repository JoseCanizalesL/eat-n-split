import FriendElement from "./FriendElement";
export default function FriendsList({
  friendList,
  selectedFriend,
  setSelectedFriend,
}) {
  return (
    <ul>
      {friendList.map((friend) => (
        <FriendElement
          friend={friend}
          key={friend.id}
          onSelectFriend={() => setSelectedFriend(friend)}
          onRemoveFriend={() => setSelectedFriend(null)}
          isSelected={selectedFriend === friend}
        />
      ))}
    </ul>
  );
}

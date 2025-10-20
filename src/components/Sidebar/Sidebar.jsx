import React from "react";
import AddFriendForm from "../AddFriendForm";
import FriendsList from "./FriendsList";
export default function Sidebar({
  friendList,
  setFriendList,
  selectedFriend,
  setSelectedFriend,
}) {
  const [newName, setNewName] = React.useState("");
  const [newImage, setNewImage] = React.useState("");
  const [isAddingFriend, setIsAddingFriend] = React.useState(false);
  function handleAddNewFriend(e) {
    e.preventDefault();
    setFriendList((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: newName, image: newImage, balance: 0 },
    ]);
    handleResetAddNewFriend();
  }
  function handleResetAddNewFriend() {
    setIsAddingFriend(false);
    setNewName("");
    setNewImage("");
  }
  return (
    <div className="sidebar">
      <FriendsList
        friendList={friendList}
        selectedFriend={selectedFriend}
        setSelectedFriend={setSelectedFriend}
      />
      {isAddingFriend ? (
        <>
          <AddFriendForm
            newName={newName}
            setNewName={setNewName}
            newImage={newImage}
            setNewImage={setNewImage}
            onAddNewFriend={handleAddNewFriend}
            isOpen={isAddingFriend}
          />
          <button
            className="button"
            type="button"
            onClick={handleResetAddNewFriend}
          >
            Close
          </button>
        </>
      ) : (
        <button className="button" onClick={() => setIsAddingFriend(true)}>
          Add Friend
        </button>
      )}
    </div>
  );
}

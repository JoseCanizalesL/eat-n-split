import React from "react";
import "./assets/index.css";
import Sidebar from "./components/Sidebar/Sidebar";

import SplitBillForm from "./components/SplitBillForm";
const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function App() {
  const [friendList, setFriendList] = React.useState(initialFriends);
  const [selectedFriend, setSelectedFriend] = React.useState(null);

  return (
    <div className="app">
      <Sidebar
        friendList={friendList}
        setFriendList={setFriendList}
        selectedFriend={selectedFriend}
        setSelectedFriend={setSelectedFriend}
      />
      {selectedFriend && (
        <SplitBillForm
          selectedFriend={selectedFriend}
          setSelectedFriend={setSelectedFriend}
          setFriendList={setFriendList}
          key={selectedFriend.id}
        />
      )}
    </div>
  );
}

export default App;

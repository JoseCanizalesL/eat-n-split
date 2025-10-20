export default function AddFriendForm({
  newName,
  setNewName,
  newImage,
  setNewImage,
  onAddNewFriend,
}) {
  return (
    <div>
      <form className="form-add-friend" onSubmit={onAddNewFriend}>
        <label>🧑‍🤝‍🧑Friend name</label>
        <input
          type="text"
          placeholder="Your friend's name..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        ></input>

        <label>📷 Image URL</label>
        <input
          type="text"
          placeholder="An image of your friend..."
          value={newImage}
          onChange={(e) => setNewImage(e.target.value)}
        ></input>
        <button className="button" type="submit">
          Add
        </button>
      </form>
    </div>
  );
}

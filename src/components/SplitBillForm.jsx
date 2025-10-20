import React from "react";
export default function SplitBillForm({
  selectedFriend,
  setSelectedFriend,
  setFriendList,
}) {
  const [billValue, setBillValue] = React.useState(0);
  const [expense, setExpense] = React.useState(0);
  const leftoverExpense = billValue - expense;
  const [youPay, setYouPay] = React.useState(true);

  function handleSubmit(e) {
    e.preventDefault();
    if (!billValue) {
      alert("There is no bill to split");
      return;
    }
    if (expense > billValue) {
      alert("There is a problem with the expenses");
      return;
    }
    setFriendList((prev) =>
      prev.map((friend) =>
        friend === selectedFriend
          ? {
              ...friend,
              balance: youPay
                ? friend.balance + leftoverExpense
                : friend.balance - leftoverExpense,
            }
          : friend
      )
    );
    resetForm();
  }
  function resetForm() {
    setSelectedFriend(null);
    setYouPay(true);
    setBillValue(0);
    setExpense(0);
  }
  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>Split a bill with {selectedFriend.name}</h2>

      <label>💰 Bill Value</label>
      <input
        type="number"
        placeholder="$$$"
        value={billValue}
        onChange={(e) =>
          setBillValue(Number(e.target.value) < 0 ? 0 : Number(e.target.value))
        }
      ></input>

      <label>🐧 Your expense</label>
      {youPay ? (
        <input
          type="number"
          placeholder="$$$"
          value={expense}
          onChange={(e) =>
            setExpense(Number(e.target.value) < 0 ? 0 : Number(e.target.value))
          }
        />
      ) : (
        <input
          type="number"
          placeholder="$$$"
          value={leftoverExpense}
          disabled
        />
      )}

      <label>👍 {selectedFriend.name}'s expenses</label>
      {!youPay ? (
        <input
          type="number"
          placeholder="$$$"
          value={expense}
          onChange={(e) =>
            setExpense(Number(e.target.value) < 0 ? 0 : Number(e.target.value))
          }
        />
      ) : (
        <input
          type="number"
          placeholder="$$$"
          value={leftoverExpense}
          disabled
        />
      )}

      <label>🤑 Who is paying the bill?</label>
      <select
        value={youPay}
        onChange={(e) => setYouPay(e.target.value === "true")}
      >
        <option value={true}>You</option>
        <option value={false}>{selectedFriend.name}</option>
      </select>

      <button className="button" type="submit">
        Split bill
      </button>
    </form>
  );
}

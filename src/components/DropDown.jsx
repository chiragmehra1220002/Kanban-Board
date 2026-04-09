const DropDown = ({ value = "", onChange }) => {
  return (
    <select value={value} onChange={onChange}>
      <option value="">Select</option>
      <option value="todo">Todo</option>
      <option value="inProgress">In Progress</option>
      <option value="done">Done</option>
    </select>
  );
};

export default DropDown;

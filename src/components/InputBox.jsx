const InputBox = ({ value, onChange, onEnter, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="mt-2 px-1 py-3 bg-gray-800  ">
      <input
        className="outline-none border-none focus:outline-none"
        value={value}
        onChange={onChange}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onEnter();
          }
        }}
        placeholder="Enter task..."
      />
    </div>
  );
};

export default InputBox;

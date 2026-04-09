import InputBox from "./InputBox";
import { v4 as uuidv4 } from "uuid";
import Task from "./Task";
import { useDroppable } from "@dnd-kit/core";

const RenderColumn = ({
  tasks,
  columnkey,
  title,
  activeKey,
  setActiveKey,
  inputs,
  setInputs,
  setTasks,
}) => {
  const { setNodeRef } = useDroppable({
    id: columnkey,
    data: {
      column: columnkey,
    },
  });

  const handleAddTask = (key) => {
    if (inputs[key].trim() === "") return;

    const newTask = {
      id: uuidv4(),
      text: inputs[key].trim(),
    };

    setTasks((prev) => ({
      ...prev,
      [key]: [...prev[key], newTask],
    }));

    setInputs((prev) => ({
      ...prev,
      [key]: "",
    }));

    setActiveKey(null);
  };
  const handleInputChange = (key, value) => {
    setInputs((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div
      ref={setNodeRef}
      className="bg-gray-950 p-4 rounded-lg text-gray-300 font-semibold min-h-[500px]"
    >
      <div className="flex justify-between items-center">
        <h3 className="text-base mb-3 font-normal text-neutral-400">{title}</h3>
      </div>

      {tasks[columnkey]?.map((task) => (
        <Task key={task.id} task={task} columnKey={columnkey} />
      ))}
      {tasks[columnkey]?.length === 0 && activeKey !== columnkey && (
        <button
          onClick={() => setActiveKey(columnkey)}
          className="mt-2 text-sm text-blue-400"
        >
          + Add
        </button>
      )}
      <InputBox
        isVisible={activeKey === columnkey || tasks[columnkey]?.length > 0}
        value={inputs[columnkey]}
        onChange={(e) => handleInputChange(columnkey, e.target.value)}
        onEnter={() => handleAddTask(columnkey)}
      />
    </div>
  );
};

export default RenderColumn;

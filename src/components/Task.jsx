import { useDraggable } from "@dnd-kit/core";

const Task = ({ task, columnKey }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
    data: {
      column: columnKey,
    },
  });

  const style = {
    padding: "8px",
    margin: "5px 0",
    background: "blue",
    cursor: "grab",
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
  };

  return (
    <>
      <div ref={setNodeRef} {...listeners} {...attributes} style={style}>
        {task.text}
      </div>
    </>
  );
};

export default Task;

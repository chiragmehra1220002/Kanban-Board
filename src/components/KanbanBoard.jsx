import { useState } from "react";
import { useEffect } from "react";
import RenderColumn from "./renderColumn";
import { DndContext, closestCenter, DragOverlay } from "@dnd-kit/core";
import Task from "./Task";

const KanbanBoard = () => {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks"); //? key create ho rahi hai localStorage me, jisme hum apne tasks ko store karenge
    return stored ? JSON.parse(stored) : { todo: [], inProgress: [], done: [] };
  });

  const [activeKey, setActiveKey] = useState(null);

  const [inputs, setInputs] = useState({
    todo: "",
    inProgress: "",
    done: "",
  });
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const fromColumn = active.data.current.column;
    const toColumn = over.data.current.column;

    if (!fromColumn || !toColumn || fromColumn === toColumn) return;

    moveTask(active.id, fromColumn, toColumn);
  };

  const [openTaskId, setOpenTaskId] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  const moveTask = (taskId, fromColumn, toColumn) => {
    setTasks((prev) => {
      const taskToMove = prev[fromColumn].find((task) => task.id === taskId);

      if (!taskToMove) return prev;

      return {
        ...prev,
        [fromColumn]: prev[fromColumn].filter((task) => task.id !== taskId),
        [toColumn]: [...prev[toColumn], taskToMove],
      };
    });
  };
  return (
    <section className="w-full px-2 py-3">
      <div className="container">
        <h1 className="text-2xl font-semibold text-neutral-500 mt-3 font-inter">
          Kanban Board
        </h1>

        <div className="grid lg:grid-cols-3 gap-4 mt-4 md:grid-cols-2 sm:grid-cols-1">
          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
            className="max-w-7xl"
          >
            {["todo", "inProgress", "done"].map((key) => {
              return (
                <RenderColumn
                  tasks={tasks}
                  columnkey={key}
                  title={
                    key === "todo"
                      ? "TO DO"
                      : key === "inProgress"
                        ? "IN PROGRESS"
                        : "DONE"
                  }
                  activeKey={activeKey}
                  setActiveKey={setActiveKey}
                  inputs={inputs}
                  setInputs={setInputs}
                  openTaskId={openTaskId}
                  setOpenTaskId={setOpenTaskId}
                  setTasks={setTasks}
                />
              );
            })}
            <DragOverlay>
              {activeKey ? (
                <div
                  style={{
                    padding: "10px",
                    background: "grey",
                    color: "white",
                    borderRadius: "8px",
                    cursor: "grabbing",
                    transform: "scale(1.1)",
                    transition: "all 0.2s ease",
                    animation: "pop 0.2s ease",
                  }}
                >
                  <Task
                    task={tasks[activeKey][openTaskId]}
                    columnKey={activeKey}
                  />
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        </div>
      </div>
    </section>
  );
};

export default KanbanBoard;

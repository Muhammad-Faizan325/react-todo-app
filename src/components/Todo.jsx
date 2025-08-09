import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faPencil,
  faTrashCan,
  faFloppyDisk,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

const Todo = ({ todo, setTodos }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.name);

  const onDelete = () => {
    setTodos((prev) => prev.filter((item) => item.id !== todo.id));
  };

  const onComplete = () => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === todo.id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const onEdit = () => {
    setDraft(todo.name); // sync with latest value before editing
    setIsEditing(true);
  };

  const onSave = () => {
    const name = draft.trim();
    setIsEditing(false);
    if (!name) {
      setDraft(todo.name);
      return;
    }
    setTodos((prev) =>
      prev.map((item) => (item.id === todo.id ? { ...item, name } : item))
    );
  };

  return (
    <div className={`todo-li ${todo.completed ? "completed" : ""}`}>
      <li className="li-list">
        {isEditing ? (
          <>
            <input
              className="li-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              autoFocus
              aria-label="Edit todo"
            />
            <button className="button-save" onClick={onSave}>
              <span className="text-save">Save</span>
              <FontAwesomeIcon icon={faFloppyDisk} />
            </button>
          </>
        ) : (
          <>
            <input
              className="li-input"
              value={todo.name}
              readOnly
              aria-label="Todo name"
            />
            <button className="button-complete" onClick={onComplete}>
              <span className="text-complete">Complete</span>
              <FontAwesomeIcon icon={faCheck} />
            </button>
            <button className="button-edit" onClick={onEdit}>
              <span className="text-edit">Edit</span>
              <FontAwesomeIcon icon={faPencil} />
            </button>
            <button className="button-delete" onClick={onDelete}>
              <span className="text-delete">Delete</span>
              <FontAwesomeIcon icon={faTrashCan} />
            </button>
          </>
        )}
      </li>
    </div>
  );
};

export default Todo;

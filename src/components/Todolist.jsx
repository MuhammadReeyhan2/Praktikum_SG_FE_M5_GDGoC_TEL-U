import React, { useMemo, useState } from 'react';
import '../assets/css/todolist.css';
import Button from './Button';
import { FaCheck } from "react-icons/fa";
import { FaTrash} from "react-icons/fa";
import NoItem from './atoms/NoItem';

const TodoList = ({ inputRef }) => {
  const [isAscending, setIsAscending] = useState(true);
  const [todo, setTodo] = useState('');

  const [list, setList] = useState([
    {
      id: 1,
      deskripsi: 'Belajar ReactJs',
      isDone: false, 
    },
  ]);

  const addTodoHandler = () => {
    if (todo.trim() === '') return;

    const data = {
      id: list.length === 0 ? 1 : list.at(-1).id + 1,
      deskripsi: todo,
      isDone: false, 
    };

    setList([...list, data]);
    setTodo('');
  };

  const deleteTodo = (id) => {
    const filterTodo = list.filter((item) => item.id !== id);
    setList(filterTodo);
  };

  
  const toggleTodoDone = (id) => {
    const updatedTodo = list.map((item) =>
      item.id === id
        ? { ...item, isDone: !item.isDone }
        : item
    );

    setList(updatedTodo);
  };

  const sortedTodo = useMemo(() => {
    return [...list].sort((a, b) => {
      if (isAscending) return a.id - b.id;
      return b.id - a.id;
    });
  }, [list, isAscending]);

  const doneCount = useMemo(() => {
    return list.filter(item => item.isDone).length;
  }, [list]);

  return (
    <div className="card todo-section">
      <h3>My Tasks</h3>

      <p>
        Todolist selesai <b>{doneCount}/{list.length}</b>
      </p>

      <div className="input-group">
        <input
          ref={inputRef}
          type="text"
          value={todo}
          placeholder="Tulis tugas baru..."
          onInput={(e) => setTodo(e.target.value)}
        />
        <Button type="button" variant="warning" onClick={() => setIsAscending(!isAscending)}>
          Filter
        </Button>
        <Button type="button" variant="primary" onClick={addTodoHandler}>
          Add
        </Button>
      </div>

      {list.length === 0 ? (
        <NoItem />
      ) : (
        <ul id="todo-list" className="todo-list">
          {sortedTodo.map((element) => (
            <li key={element.id}>
              <span style={{
                textDecoration: element.isDone ? 'line-through' : 'none',
                opacity: element.isDone ? 0.6 : 1
              }}>
                <b>{element.id}</b> {element.deskripsi}
              </span>
              <Button
                variant={element.isDone ? 'secondary' : 'success'} onClick={() => toggleTodoDone(element.id)}>
                <FaCheck />
              </Button>
              <Button variant="danger" onClick={() => deleteTodo(element.id)}>
                <FaTrash />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoList;

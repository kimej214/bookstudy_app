import "./TodoApp.css";
import Header from "./TodoApp/Header";
import TodoEditor from "./TodoApp/TodoEditor";
import TodoList from "./TodoApp/TodoList";
import React, { createContext, useCallback, useReducer, useRef } from "react";
export const TodoStateContext = createContext();
export const TodoDispatchContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "CREATE":
      return [action.newItem, ...state];
    case "UPDATE":
      return state.map((item) =>
        item.id === action.targetId
          ? {
              ...item,
              isDone: !item.isDone,
            }
          : item
      );
    case "DELETE":
      return state.filter((item) => item.id !== action.targetId);
    default:
      return state;
  }
};

export default function TodoApp() {
  const idRef = useRef(4);

  const [todo, dispatch] = useReducer(reducer, [
    {
      id: 0,
      isDone: false,
      content: "react 공부하기",
      createdDate: new Date().getTime(),
    },
    {
      id: 1,
      isDone: false,
      content: "빨래 널기",
      createdDate: new Date().getTime(),
    },
    {
      id: 2,
      isDone: false,
      content: "노래 연습하기",
      createdDate: new Date().getTime(),
    },
    {
      id: 3,
      isDone: false,
      content: "요리하기",
      createdDate: new Date().getTime(),
    },
  ]);

  const onCreate = (content) => {
    dispatch({
      type: "CREATE",
      newItem: {
        id: idRef.current,
        content,
        isDone: false,
        createdDate: new Date().getTime(),
      },
    });
    idRef.current += 1;
  };

  const onUpdate = useCallback((targetId) => {
    dispatch({
      type: "UPDATE",
      targetId,
    });
  }, []);

  const onDelete = useCallback((targetId) => {
    dispatch({
      type: "DELETE",
      targetId,
    });
  }, []);

  return (
    <div className="TodoApp">
      <TodoStateContext.Provider value={todo}>
        <TodoDispatchContext.Provider value={{ onCreate, onUpdate, onDelete }}>
          <Header />
          <TodoEditor />
          <TodoList />
        </TodoDispatchContext.Provider>
      </TodoStateContext.Provider>
    </div>
  );
}

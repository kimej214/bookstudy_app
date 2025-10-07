import { Outlet, Link } from "react-router-dom";
import "./Diary.css";

import React, { useEffect, useReducer, useRef, useState } from "react";
export const DiaryStateContext = React.createContext();
export const DiaryDispatchContext = React.createContext();

const reducer = (state, action) => {
  let newState = state;

  switch (action.type) {
    case "INIT":
      newState = action.data;
      break;
    case "CREATE":
      newState = [action.data, ...state];
      break;
    case "UPDATE":
      newState = state.map((item) =>
        String(item.id) === String(action.data.id) ? { ...action.data } : item
      );
      break;
    case "DELETE":
      newState = state.filter(
        (item) => String(item.id) !== String(action.targetId)
      );
      break;
    default:
      return state;
  }

  if (action.type !== "INIT") {
    localStorage.setItem("diary", JSON.stringify(newState));
  }

  return newState;
};

export default function Diary() {
  const [data, dispatch] = useReducer(reducer, []);
  const idRef = useRef(0);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    const rawData = localStorage.getItem("diary");
    if (!rawData) {
      setIsDataLoaded(true);
      return;
    }

    try {
      const localData = JSON.parse(rawData);
      if (!Array.isArray(localData)) throw new Error("데이터 형식 오류");

      localData.sort((a, b) => Number(b.id) - Number(a.id));
      idRef.current = Number(localData[0]?.id || 0) + 1;
      dispatch({ type: "INIT", data: localData });
    } catch (e) {
      console.error("로컬스토리지 파싱 오류:", e);
      dispatch({ type: "INIT", data: [] });
      idRef.current = 0;
    }

    setIsDataLoaded(true);
  }, []);

  const onCreate = (date, content, emotionId) => {
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current,
        date: new Date(date).getTime(),
        content,
        emotionId,
      },
    });
    idRef.current += 1;
  };

  const onUpdate = (targetId, date, content, emotionId) => {
    dispatch({
      type: "UPDATE",
      data: {
        id: targetId,
        date: new Date(date).getTime(),
        content,
        emotionId,
      },
    });
  };

  const onDelete = (targetId) => {
    dispatch({
      type: "DELETE",
      targetId,
    });
  };

  if (!isDataLoaded) {
    return <div>데이터를 불러오는 중입니다</div>;
  } else {
    return (
      <DiaryStateContext.Provider value={data}>
        <DiaryDispatchContext.Provider value={{ onCreate, onUpdate, onDelete }}>
          <div className="Diary">
            <hr />
            <div className="DiaryContent ">
              <Outlet />
            </div>
          </div>
        </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
    );
  }
}

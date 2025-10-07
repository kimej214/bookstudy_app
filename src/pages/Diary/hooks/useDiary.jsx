import { useContext, useEffect, useState } from "react";
import { DiaryStateContext } from "../../Diary";
import { useNavigate } from "react-router-dom";

export default function useDiary(id) {
  const data = useContext(DiaryStateContext);
  const [diary, setDiary] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    const matchDiary = data.find((item) => String(item.id) === String(id));
    if (matchDiary) {
      setDiary(matchDiary);
    } else {
      alert("일기가 존재하지 않습니다");
      navigate("/diary", { replace: true });
    }
  }, [id, data]);

  return diary;
}

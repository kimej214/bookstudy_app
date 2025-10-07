import { useNavigate, useParams } from "react-router-dom";
import useDiary from "../hooks/useDiary";
import Header from "../component/Header";
import Button from "../component/Button";
import { getFormattedDate } from "../util";
import "./DDiary.css";
import Viewer from "../component/Viewer";

export default function DDiary() {
  const { id } = useParams();
  const data = useDiary(id);
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  const goEdit = () => {
    navigate(`/diary/Edit/${id}`);
  };

  if (!data) {
    console.log("일기를 불러오는 중..");
    return <div>일기를 불러오고 있습니다...</div>;
  } else {
    const { date, emotionId, content } = data;
    const title = `${getFormattedDate(new Date(Number(date)))}`;

    return (
      <div>
        <Header
          title={title}
          leftChild={<Button text={"< 뒤로 가기"} onClick={goBack} />}
          rightChild={<Button text={"수정하기"} onClick={goEdit} />}
        />
        <div className="diary_content">
          <Viewer content={content} emotionId={emotionId} />
        </div>
      </div>
    );
  }
}

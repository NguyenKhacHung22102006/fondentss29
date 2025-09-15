
import { useEffect } from "react";
import axios from "axios";

function App() {
  const getAllStudents = async () => {
    try {
      const response = await axios.get("http://localhost:3000/student");
      console.log("Danh sách sinh viên:", response.data);
    } catch (error) {
      console.error("Lỗi khi gọi API:", error);
    }
  };
  useEffect(() => {
    getAllStudents();
  }, []);

  return (
    <div>
      <h1>Ex03 - Axios API Student</h1>
      <p>Mở console để xem danh sách sinh viên</p>
    </div>
  );
}

export default App;


import { useEffect } from "react";
import axios from "axios";
function App() {
  const getAllStudent = async () => {
    try {
      const response = await axios.get("http://localhost:3000/student");
      console.log("Danh sách sinh viên:", response.data);
    } catch (error) {
      console.error("Lỗi khi gọi API:", error);
    }
  };
  const getStudentById = async (id) => {
    try {
      const response = await axios.get(`http://localhost:3000/student/${id}`);
      if (response.data) {
        console.log("Thông tin sinh viên:", response.data);
      } else {
        console.log("Không tìm thấy bản ghi");
      }
    } catch (error) {
      console.error("Không tìm thấy bản ghi");
    }
  };
  useEffect(() => {
    getAllStudent();  
    getStudentById(3);     
    getStudentById(99);    
  }, []);

  return (
    <div>
      <h1>Ex03 - Axios API Student</h1>
      <p>Mở console (F12) để xem dữ liệu</p>
    </div>
  );
}

export default App;

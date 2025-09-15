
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
  const createStudent = async () => {
    const newStudent = {
      student_name: "Nguyễn Văn F",
      email: "vanf@example.com",
      address: "Hà Nội",
      phone: "0911222333",
      status: true,
      created_at: new Date().toISOString().split("T")[0]
    };

    try {
      const response = await axios.post("http://localhost:3000/student", newStudent);
      console.log("Thêm sinh viên thành công:", response.data);
    } catch (error) {
      console.error("Lỗi khi thêm sinh viên:", error);
    }
  };
  useEffect(() => {
    getAllStudent();   
    getStudentById(2)
    createStudent();     
  }, []);

  return (
    <div>
      <h1>Ex03 - Axios API Student</h1>
      <p>Mở console (F12) để xem dữ liệu</p>
    </div>
  );
}

export default App;

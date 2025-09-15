
import { useEffect } from "react";
function App() {
  const getAllProduct = async () => {
    try {
      const response = await fetch("http://localhost:3000/product");
      if (!response.ok) {
        throw new Error("Lỗi khi fetch API");
      }
      const data = await response.json();
      console.log("Danh sách sản phẩm:", data);
    } catch (error) {
      console.error("Lỗi:", error);
    }
  };
  useEffect(() => {
    getAllProduct();
  }, []);

  return (
    <div>
      <h1>Ex02 - Fetch API Product</h1>
      <p>Mở console để xem danh sách sản phẩm</p>
    </div>
  );
}

export default App;

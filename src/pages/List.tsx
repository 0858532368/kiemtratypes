import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Course {
  id: string;
  courseName: string;
  views: number;
  thumbnail: string;
  note: string;
  category: string;
}

function List() {
  const [courses, setCourses] = useState<Course[]>([]);

  const getAll = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/courses");
      setCourses(data);
    } catch (error) {
      console.error("Lỗi khi tải dữ liệu:", error);
    }
  };

  useEffect(() => {
    getAll();
  }, []);

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa khóa học này?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3000/courses/${id}`);
      toast.success("Xóa khóa học thành công!");
      setCourses(courses.filter((course) => course.id !== id));
    } catch (error) {
      console.error("Lỗi khi xóa:", error);
      toast.error("Xóa thất bại!");
    }
  };

  return (
    <div className="container mt-4">
      <h1>Danh sách khóa học</h1>
      <table className="table table-hover table-bordered table-striped mt-3">
        <thead>
          <tr>
            <th>#</th>
            <th>Tên khóa học</th>
            <th>Lượt xem</th>
            <th>Ảnh</th>
            <th>Ghi chú</th>
            <th>Danh mục</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {courses.length > 0 ? (
            courses.map((course, index) => (
              <tr key={course.id}>
                <td>{index + 1}</td>
                <td>{course.courseName}</td>
                <td>{course.views}</td>
                <td>
                  <img
                    src={course.thumbnail}
                    alt={course.courseName}
                    width="80"
                    height="60"
                    style={{ objectFit: "cover" }}
                  />
                </td>
                <td>{course.note}</td>
                <td>{course.category}</td>
                <td>
                  <button
                    onClick={() => handleDelete(course.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7} className="text-center">
                Đang tải dữ liệu...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default List;

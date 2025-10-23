
 import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

interface FormData {
  courseName: string;
  views: number;
  thumbnail: string;
  note: string;
  category: string;
}
function Edit() {
  const nav = useNavigate();

  const { register, handleSubmit, reset } = useForm<FormData>();

  const { id } = useParams();

  useEffect(() => {
    const getById = async () => {
      const { data } = await axios.get("http://localhost:3000/courses/&quot; + id");
      reset(data);
    };
    if (id) {
      getById();
    }
  }, [id]);

  const onSubmit = async (values: FormData) => {
    await axios.put("http://localhost:3000/courses/&quot; + id, values");
    toast.success("update thanh cong");
    nav("/courses");
  };
  return (
    <div>
      <h1>Thêm mới</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label htmlFor="text" className="form-label">
            courseName
          </label>
          <input
            {...register("courseName")}
            type="text"
            className="form-control"
            id="text"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="text" className="form-label">
            views
          </label>
          <input
            {...register("views")}
            type="number"
            className="form-control"
            id="text"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="text" className="form-label">
            thumbnail
          </label>
          <input
            {...register("thumbnail")}
            type="text"
            className="form-control"
            id="text"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="text" className="form-label">
            note
          </label>
          <input
            {...register("note")}
            type="text"
            className="form-control"
            id="text"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="selectOption" className="form-label">
            Select - option
          </label>
          <select className="form-select" {...register("category")}>
            <option value={"Javascript"}>Javascript</option>
            <option value={"Javascript2"}>Javascript2</option>
            <option value={"Javascript3"}>Javascript3</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Edit;
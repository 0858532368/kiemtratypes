 import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import z from "zod";

interface FormData {
  courseName: string;
  views: number;
  thumbnail: string;
  note: string;
  category: string;
}

const createSchema = z.object({
  courseName: z.string().min(3),
  views: z.number().min(1),
  thumbnail: z.string().min(1),
  category: z.string().min(1),
  note: z.string(),
});

function Add() {
  const nav = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(createSchema),
  });

  const onSubmit = async (values: FormData) => {
    await axios.post("http://localhost:3000/courses&quot;, values");
    toast.success("them thanh cong");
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
          {errors?.courseName && <span>{errors.courseName.message}</span>}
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

export default Add;
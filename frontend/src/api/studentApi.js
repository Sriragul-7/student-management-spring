import axios from "axios";

const studentApi = axios.create({
  baseURL: "http://localhost:8081/api",
});

export const getStudents = (params) =>
  studentApi.get("/students/search", { params });

export const getStudentStats = () =>
  studentApi.get("/students");

export const createStudent = (student) =>
  studentApi.post("/students", student);

export const updateStudent = (id, student) =>
  studentApi.put(`/students/${id}`, student);

export const deleteStudent = (id) =>
  studentApi.delete(`/students/${id}`);

export default studentApi;

import axios from "axios";

const BASE_URL = "http://localhost:8082/mou";

export const getAllStudents = () => axios.get(`${BASE_URL}/students`);
export const addStudent = (student) =>
  axios.post(`${BASE_URL}/addStudent`, student);
export const updateStudent = (id, student) =>
  axios.put(`${BASE_URL}/${id}`, student);
export const deleteStudent = (id) => axios.delete(`${BASE_URL}/students/${id}`);

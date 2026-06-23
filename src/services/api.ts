import axios from "axios";

const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com"
});

export const getJobs = async () => {
  const res = await API.get("/posts");
  return res.data.slice(0, 10).map((job, index) => ({
    id: job.id,
    title: "Frontend Developer " + index,
    skills: ["React", "JavaScript", "CSS"],
    description: job.body
  }));
};
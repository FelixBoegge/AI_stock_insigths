import axios from "axios";

const localApi = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
});

export default localApi;
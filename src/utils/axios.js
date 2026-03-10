import axios from "axios";

const instance = axios.create({
  baseURL: 'https://6918854421a96359487052fb.mockapi.io',
  headers: {'content-type': 'application/json'}
});
export default instance;
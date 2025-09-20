import axios from 'axios';

export async function buscarAtrasos() {
  const { data } = await axios.get('https://api.banco-biblioteca.com/atrasos');
  return data;
}

import axios from 'axios';

export async function buscarMultas() {
  const { data } = await axios.get('https://api.banco-biblioteca.com/multas');
  return data;
}

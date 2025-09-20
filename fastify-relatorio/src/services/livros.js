import axios from 'axios';

export async function buscarLivros() {
  const { data } = await axios.get('https://api.banco-biblioteca.com/livros');
  return data;
}

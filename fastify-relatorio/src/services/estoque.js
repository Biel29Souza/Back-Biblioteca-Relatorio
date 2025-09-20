import axios from 'axios';

export async function buscarEstoque() {
  const { data } = await axios.get('https://api.banco-biblioteca.com/estoque');
  return data;
}

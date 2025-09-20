import axios from 'axios';

export async function buscarUsuarios() {
  const { data } = await axios.get('https://api.banco-biblioteca.com/usuarios');
  return data;
}
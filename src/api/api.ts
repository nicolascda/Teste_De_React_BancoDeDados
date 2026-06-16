import axios from 'axios';

const api = axios.create({
  // Colamos o seu link gerado pelo ngrok aqui dentro
  baseURL: 'https://stood-harpist-unfilled.ngrok-free.dev', 
  
  timeout: 25000, // Tempo de espera para o banco de dados distante
  headers: {
    'Content-Type': 'application/json',
    // Mantém o cabeçalho para pular a tela de aviso do ngrok
    'ngrok-skip-browser-warning': 'true',
  },
});

export default api;
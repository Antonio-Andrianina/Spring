import axios from 'axios';

const API_URL = 'http://localhost:5000/api/characters';

export const getCharacters = () => axios.get(API_URL);
export const searchCharacters = (query) => axios.get(`${API_URL}/search?q=${query}`);
export const addCharacter = (character) => axios.post(API_URL, character);
export const updateCharacter = (id, character) => axios.put(`${API_URL}/${id}`, character);
export const deleteCharacter = (id) => axios.delete(`${API_URL}/${id}`);
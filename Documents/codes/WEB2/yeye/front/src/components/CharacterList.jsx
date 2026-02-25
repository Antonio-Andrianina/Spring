import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash, faPlus } from '@fortawesome/free-solid-svg-icons';
import {
  getCharacters,
  searchCharacters,
  deleteCharacter
} from '../services/api';
import CharacterRow from './CharacterRow';
import SearchBar from './SearchBar';
import CharacterForm from './CharacterForm';

const CharacterList = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingCharacter, setEditingCharacter] = useState(null);

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      const response = await getCharacters();
      setCharacters(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    try {
      setLoading(true);
      const response = await searchCharacters(query);
      setCharacters(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteCharacter(id);
      setCharacters(characters.filter(character => character.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (character) => {
    setEditingCharacter(character);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingCharacter(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingCharacter(null);
  };

  const handleFormSubmit = () => {
    fetchCharacters();
    handleFormClose();
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="character-list">
      <div className="list-header">
        <h2>Marvel Characters</h2>
        <div className="actions">
          <SearchBar onSearch={handleSearch} />
          <button onClick={handleAddNew} className="btn-add">
            <FontAwesomeIcon icon={faPlus} /> Add Hero
          </button>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Real Name</th>
            <th>Universe</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {characters.length > 0 ? (
            characters.map(character => (
              <CharacterRow
                key={character.id}
                character={character}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <tr>
              <td colSpan="4">No characters found</td>
            </tr>
          )}
        </tbody>
      </table>

      {showForm && (
        <CharacterForm
          character={editingCharacter}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
        />
      )}
    </div>
  );
};

export default CharacterList;
import React, { useState, useEffect } from 'react';
import { 
  addCharacter, 
  updateCharacter 
} from '../services/api';

const CharacterForm = ({ character, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    realName: '',
    universe: 'Earth-616'
  });

  useEffect(() => {
    if (character) {
      setFormData({
        name: character.name,
        realName: character.realName,
        universe: character.universe
      });
    }
  }, [character]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (character) {
        await updateCharacter(character.id, formData);
      } else {
        await addCharacter(formData);
      }
      onSubmit();
    } catch (error) {
      alert('Error saving character: ' + error.message);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{character ? 'Edit Character' : 'Add New Character'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Hero Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Real Name:</label>
            <input
              type="text"
              name="realName"
              value={formData.realName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Universe:</label>
            <input
              type="text"
              name="universe"
              value={formData.universe}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CharacterForm;
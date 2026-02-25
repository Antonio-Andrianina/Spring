import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

const CharacterRow = ({ character, onEdit, onDelete }) => {
  return (
    <tr>
      <td>{character.name}</td>
      <td>{character.realName}</td>
      <td>{character.universe}</td>
      <td className="actions">
        <button onClick={() => onEdit(character)} className="btn-edit">
          <FontAwesomeIcon icon={faEdit} />
        </button>
        <button onClick={() => onDelete(character.id)} className="btn-delete">
          <FontAwesomeIcon icon={faTrash} />
        </button>
      </td>
    </tr>
  );
};

export default CharacterRow;
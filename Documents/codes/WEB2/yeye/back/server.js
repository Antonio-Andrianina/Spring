const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'characters.json');

app.use(cors());
app.use(express.json());



async function readData() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await fs.writeFile(DATA_FILE, JSON.stringify({ characters: [] }, null, 2));
      return { characters: [] };
    }
    throw error;
  }
}

async function writeData(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

app.get('/api/characters', async (req, res) => {
  try {
    const data = await readData();
    res.json(data.characters);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read characters data' });
  }
});

app.get('/api/characters/search', async (req, res) => {
  try {
    const { q } = req.query;
    const data = await readData();
    
    if (!q) {
      return res.json(data.characters);
    }

    const filteredCharacters = data.characters.filter(character => 
      character.name.toLowerCase().includes(q.toLowerCase()) || 
      character.realName.toLowerCase().includes(q.toLowerCase())
    );
    
    res.json(filteredCharacters);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search characters' });
  }
});


app.post('/api/characters', async (req, res) => {
  try {
    const { name, realName, universe } = req.body;
    
    if (!name || !realName || !universe) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const data = await readData();
    const newCharacter = {
      id: uuidv4(),
      name,
      realName,
      universe
    };

    data.characters.push(newCharacter);
    await writeData(data);

    res.status(201).json(newCharacter);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add character' });
  }
});


app.put('/api/characters/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, realName, universe } = req.body;
    
    if (!name || !realName || !universe) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const data = await readData();
    const characterIndex = data.characters.findIndex(c => c.id === id);
    
    if (characterIndex === -1) {
      return res.status(404).json({ error: 'Character not found' });
    }

    data.characters[characterIndex] = {
      ...data.characters[characterIndex],
      name,
      realName,
      universe
    };

    await writeData(data);
    res.json(data.characters[characterIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update character' });
  }
});


app.delete('/api/characters/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await readData();
    
    const characterIndex = data.characters.findIndex(c => c.id === id);
    if (characterIndex === -1) {
      return res.status(404).json({ error: 'Character not found' });
    }

    const deletedCharacter = data.characters.splice(characterIndex, 1);
    await writeData(data);
    
    res.json(deletedCharacter[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete character' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
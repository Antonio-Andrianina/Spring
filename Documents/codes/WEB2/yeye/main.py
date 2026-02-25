from fastapi import FastAPI
from fastapi.responses import JSONResponse
import json

app = FastAPI()

# Lecture du fichier JSON au démarrage
with open("characters.json", "r", encoding="utf-8") as f:
    data = json.load(f)

@app.get("/characters")
async def get_characters():
    return JSONResponse(content=data["characters"])

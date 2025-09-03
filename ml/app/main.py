from fastapi import FastAPI
from pydantic import BaseModel
from .model import analyze

class Drill(BaseModel):
    sport: str
    drillType: str
    value: float
    units: str = ''

app = FastAPI()

@app.post('/analyze')
def analyze_route(d: Drill):
    return analyze(d.sport, d.drillType, d.value)

@app.get('/health')
def health():
    return {'status':'ok'}

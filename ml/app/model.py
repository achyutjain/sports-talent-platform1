BENCHMARKS = {
  'football': {
    'run': { 'best': 11.0, 'unit': 's'},
    'jump': { 'best': 65.0, 'unit': 'cm'},
    'pushups': { 'best': 40, 'unit': 'count'}
  },
  'athletics': {
    'run': { 'best': 10.5, 'unit': 's'},
    'jump': { 'best': 750.0, 'unit': 'cm'}
  }
}

def analyze(sport: str, drillType: str, value: float):
  s = (sport or '').lower()
  d = (drillType or '').lower()
  bm = BENCHMARKS.get(s, {}).get(d)
  if not bm:
    return { 'normalized_score': 50.0, 'recommendation': 'No benchmark available; keep training.' }
  if d == 'run':
    score = bm['best'] / (value if value > 0 else bm['best'])
  else:
    score = (value if value > 0 else 0) / bm['best']
  score = max(0.0, min(1.0, score))
  norm = round(score * 100, 1)
  if norm < 50:
    rec = 'Focus on fundamentals and conditioning.'
  elif norm < 75:
    rec = 'Good — increase intensity and sport-specific drills.'
  else:
    rec = 'Excellent — target trials and advanced training.'
  return { 'normalized_score': norm, 'recommendation': rec }

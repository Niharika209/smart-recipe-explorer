# API Documentation

Base URL: `http://localhost:5000/api`

## Recipe Endpoints

### GET /recipes
Get all recipes

```bash
GET /api/recipes
```

### GET /recipes/search
Search and filter recipes:
- `search` - Search in name, cuisine, ingredients
- `cuisine` - Filter by cuisine
- `ingredient` - Filter by ingredient
- `veg` - Vegetarian only (true/false)
- `maxTime` - Max prep time in minutes


```bash
GET /api/recipes/search?cuisine=Italian&veg=true&maxTime=30
```

### GET /recipes/:id
Get specific recipe by ID

```bash
GET /api/recipes/507f1f77bcf86cd799439011
```

## AI Endpoints

### POST /ai/explain
Simplify recipe instructions

```json
{
  "instructions": "Sauté the onions until translucent"
}
```

### POST /ai/suggest
Get recipe suggestions from ingredients

```json
{
  "ingredients": "chicken, tomatoes, garlic"
}
```

## Testing

**cURL:**
```bash
curl http://localhost:5000/api/recipes
curl -X POST http://localhost:5000/api/ai/explain -H "Content-Type: application/json" -d '{"instructions": "your instructions"}'
```

**PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/recipes" -Method Get
```

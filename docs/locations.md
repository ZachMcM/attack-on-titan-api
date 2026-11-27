# Locations

36 locations across 2 pages. [Back to docs](README.md)

## Schema

| Key | Type | Description |
| --- | --- | --- |
| `id` | int | The location's id. |
| `name` | string | The location's name. |
| `img` | string | URL of the location's image. |
| `territory` | string | The territory the location is in. |
| `region` | string | The region the location is in. |
| `notable_inhabitants` | string[] | The location's notable inhabitants. |
| `notable_former_inhabitants` | string[] | The location's notable former inhabitants. |
| `debut` | string | URL of the first episode the location appears in. |

## Get all locations

```
GET http://localhost:3000/locations
```

```json
{
  "info": {
    "count": 36,
    "pages": 2,
    "next_page": "http://localhost:3000/locations?page=2",
    "prev_page": null
  },
  "results": [
    {
      "id": 1,
      "name": "Basement",
      "img": "https://static.wikia.nocookie.net/shingekinokyojin/images/9/90/Anime_basement.png/revision/latest/scale-to-width-down/350?cb=20190610052624",
      "territory": "Shiganshina District",
      "region": "South",
      "notable_inhabitants": [],
      "notable_former_inhabitants": [],
      "debut": "http://localhost:3000/episodes/10"
    },
    {
      "id": 2,
      "name": "Braus Stables",
      "img": "https://static.wikia.nocookie.net/shingekinokyojin/images/2/2b/Falco_and_Gabi_arrive_at_the_stables.png/revision/latest/scale-to-width-down/350?cb=20230318132617",
      "territory": "Dauper",
      "region": "South",
      "notable_inhabitants": [
        "Braus family",
        "http://localhost:3000/characters/131",
        "http://localhost:3000/characters/147",
        "http://localhost:3000/characters/132"
      ],
      "notable_former_inhabitants": [],
      "debut": "http://localhost:3000/episodes/70"
    },
    // ...
  ]
}
```

## Get a single location

```
GET http://localhost:3000/locations/1
```

Returns one location object, like `Basement` above.

## Get multiple locations

```
GET http://localhost:3000/locations/1,2
```

Returns an array of location objects, ordered by id.

## Filter locations

| Parameter | Match | Example values |
| --- | --- | --- |
| `name` | partial | `district` |
| `territory` | partial | `wall rose`, `marley` |
| `region` | partial | `south`, `north`, `east` |

```
GET http://localhost:3000/locations?territory=wall%20rose
```

```json
{
  "info": {
    "count": 12,
    "pages": 1,
    "next_page": null,
    "prev_page": null
  },
  "results": [
    // Calaneth District, Dauper, ...
  ]
}
```

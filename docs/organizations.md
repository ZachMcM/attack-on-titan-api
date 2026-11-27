# Organizations

17 organizations on 1 page. [Back to docs](README.md)

## Schema

| Key | Type | Description |
| --- | --- | --- |
| `id` | int | The organization's id. |
| `name` | string | The organization's name. |
| `img` | string | URL of the organization's image. |
| `occupations` | string[] | What the organization does. |
| `notable_members` | string[] | The organization's notable members. |
| `notable_former_members` | string[] | The organization's notable former members. |
| `affiliation` | string | Who the organization is affiliated with. |
| `debut` | string | URL of the first episode the organization appears in. |

## Get all organizations

```
GET http://localhost:3000/organizations
```

```json
{
  "info": {
    "count": 17,
    "pages": 1,
    "next_page": null,
    "prev_page": null
  },
  "results": [
    {
      "id": 1,
      "name": "Anti-Marleyan Volunteers",
      "img": "https://static.wikia.nocookie.net/shingekinokyojin/images/3/36/Anti-Marleyan_Volunteers_%28Anime%29.jpeg/revision/latest/scale-to-width-down/350?cb=20210211153018",
      "occupations": [],
      "notable_members": ["http://localhost:3000/characters/183"],
      "notable_former_members": [],
      "affiliation": "unknown",
      "debut": "http://localhost:3000/episodes/68"
    },
    // ...
  ]
}
```

## Get a single organization

```
GET http://localhost:3000/organizations/17
```

```json
{
  "id": 17,
  "name": "Warriors",
  "img": "https://static.wikia.nocookie.net/shingekinokyojin/images/4/4f/Warriors_%28854%29.png/revision/latest/scale-to-width-down/350?cb=20220321040257",
  "occupations": [
    "Serving as the main force as Marleyan military's main ground assault unit ground-based warfare",
    "Titan Warriors act as the main assault force in ground-based combat",
    "Acted as spies in the Paradis Island Operation."
  ],
  "notable_members": [
    "http://localhost:3000/characters/86",
    "http://localhost:3000/characters/87",
    "http://localhost:3000/characters/88",
    "http://localhost:3000/characters/89"
  ],
  "notable_former_members": [],
  "affiliation": "Marleyan military",
  "debut": "http://localhost:3000/episodes/29"
}
```

## Get multiple organizations

```
GET http://localhost:3000/organizations/5,17
```

Returns an array of organization objects, ordered by id.

## Filter organizations

| Parameter | Match | Example values |
| --- | --- | --- |
| `name` | partial | `regiment` |
| `affiliation` | partial | `marley`, `military`, `unknown` |

`affiliation=marley` also matches `Marleyan military`:

```
GET http://localhost:3000/organizations?affiliation=marley
```

```json
{
  "info": {
    "count": 3,
    "pages": 1,
    "next_page": null,
    "prev_page": null
  },
  "results": [
    // Marley Public Security, Titan Biology Research Society, Warriors
  ]
}
```

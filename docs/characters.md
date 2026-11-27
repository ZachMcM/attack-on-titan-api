# Characters

201 characters across 11 pages. [Back to docs](README.md)

## Schema

| Key | Type | Description |
| --- | --- | --- |
| `id` | int | The character's id. |
| `name` | string | The character's name. |
| `img` | string | URL of the character's image. |
| `alias` | string[] | The character's aliases. |
| `species` | string[] | The character's species. |
| `gender` | string | The character's gender. |
| `age` | int or string | The character's age, or `"unknown"`. |
| `height` | string | The character's height. |
| `relatives` | object[] | Families the character belongs to, each with `family` and `members`. |
| `birthplace` | string | The character's birthplace. |
| `residence` | string | The character's residence. |
| `status` | string | `Alive`, `Deceased`, or `Unknown`. |
| `occupation` | string | The character's occupation. |
| `groups` | object[] | Groups the character belongs to, each with `name` and `sub_groups`. |
| `roles` | string[] | The character's roles. |
| `episodes` | string[] | URLs of the episodes the character appears in. |

## Get all characters

```
GET http://localhost:3000/characters
```

```json
{
  "info": {
    "count": 201,
    "pages": 11,
    "next_page": "http://localhost:3000/characters?page=2",
    "prev_page": null
  },
  "results": [
    {
      "id": 1,
      "name": "Armin Arlelt",
      "img": "https://static.wikia.nocookie.net/shingekinokyojin/images/9/93/Armin_Arlelt_%28Anime%29_character_image.png/revision/latest/scale-to-width-down/350?cb=20210322005647",
      "alias": ["Colossal Titan"],
      "species": ["Human", "Intelligent Titan"],
      "gender": "Male",
      "age": 19,
      "height": "60 m (Colossal Titan form)",
      "relatives": [
        {
          "family": "Arlelt family",
          "members": ["Unnamed father", "Unnamed mother", "Unnamed grandfather"]
        }
      ],
      "birthplace": "Shiganshina District",
      "residence": "Wall Rose",
      "status": "Alive",
      "occupation": "Soldier",
      "groups": [
        {
          "name": "Scout Regiment",
          "sub_groups": ["Special Operations Squad"]
        }
      ],
      "roles": ["Colossal Titans", "Scout Regiment Commanders"],
      "episodes": [
        "http://localhost:3000/episodes/1",
        "http://localhost:3000/episodes/2",
        // ...
      ]
    },
    // ...
  ]
}
```

## Get a single character

```
GET http://localhost:3000/characters/188
```

```json
{
  "id": 188,
  "name": "Eren Jaeger",
  "img": "https://static.wikia.nocookie.net/shingekinokyojin/images/a/a1/Eren_Jaeger_%28Anime%29_character_image.png/revision/latest/scale-to-width-down/350?cb=20220123225500",
  "alias": ["Suicidal Maniac", "Titan boy", "Attack Titan", "Founding Titan", "War Hammer Titan", "..."],
  "species": ["Human", "Intelligent Titan"],
  "gender": "Male",
  "age": 19,
  "height": "15 m (Titan form)",
  "relatives": [
    {
      "family": "Jaeger family",
      "members": [
        "http://localhost:3000/characters/160",
        "http://localhost:3000/characters/161",
        "http://localhost:3000/characters/184",
        "http://localhost:3000/characters/173",
        "Unnamed grandmother",
        "http://localhost:3000/characters/181"
      ]
    }
  ],
  "birthplace": "Shiganshina District",
  "residence": "Wall Rose",
  "status": "Alive",
  "occupation": "Soldier",
  "groups": [],
  "roles": ["Attack Titans", "Founding Titans", "War Hammer Titans"],
  "episodes": [
    "http://localhost:3000/episodes/1",
    // ...
  ]
}
```

## Get multiple characters

```
GET http://localhost:3000/characters/188,1
```

Returns an array of character objects, ordered by id.

## Filter characters

| Parameter | Match | Example values |
| --- | --- | --- |
| `name` | partial | `eren`, `ackerman` |
| `gender` | exact | `male`, `female`, `unknown` |
| `status` | exact | `alive`, `deceased`, `unknown` |
| `occupation` | exact | `soldier`, `warrior`, `king` |

```
GET http://localhost:3000/characters?status=alive&occupation=soldier
```

```json
{
  "info": {
    "count": 26,
    "pages": 2,
    "next_page": "http://localhost:3000/characters?status=alive&occupation=soldier&page=2",
    "prev_page": null
  },
  "results": [
    // Armin Arlelt, Mikasa Ackermann, Jean Kirschtein, ...
  ]
}
```

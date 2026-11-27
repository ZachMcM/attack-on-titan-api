# Episodes

88 episodes across 5 pages. [Back to docs](README.md)

## Schema

| Key | Type | Description |
| --- | --- | --- |
| `id` | int | The episode's id. |
| `name` | string | The episode's name. |
| `img` | string | URL of the episode's image. |
| `episode` | string | Season and episode code, such as `S1E01`. |
| `characters` | string[] | URLs of the characters and titans in the episode. |

## Get all episodes

```
GET http://localhost:3000/episodes
```

```json
{
  "info": {
    "count": 88,
    "pages": 5,
    "next_page": "http://localhost:3000/episodes?page=2",
    "prev_page": null
  },
  "results": [
    {
      "id": 1,
      "name": "To You, in 2000 Years: The Fall of Shiganshina, Part 1",
      "img": "https://static.wikia.nocookie.net/shingekinokyojin/images/b/b4/The_Colossal_Titan_outside_Shiganshina.png/revision/latest/scale-to-width-down/350?cb=20180721185812",
      "episode": "S1E01",
      "characters": [
        "http://localhost:3000/characters/188",
        "http://localhost:3000/titans/4",
        "http://localhost:3000/characters/1",
        // ...
      ]
    },
    // ...
  ]
}
```

## Get a single episode

```
GET http://localhost:3000/episodes/88
```

```json
{
  "id": 88,
  "name": "THE FINAL CHAPTERS Special 1",
  "img": "https://static.wikia.nocookie.net/shingekinokyojin/images/1/18/Levi_bids_Hange_farewell.png/revision/latest/scale-to-width-down/350?cb=20230304060942",
  "episode": "S4E29",
  "characters": [
    "http://localhost:3000/characters/2",
    "http://localhost:3000/characters/188",
    "http://localhost:3000/characters/174",
    // ...
  ]
}
```

## Get multiple episodes

```
GET http://localhost:3000/episodes/87,88
```

Returns an array of episode objects, ordered by id.

## Filter episodes

| Parameter | Match | Example values |
| --- | --- | --- |
| `name` | partial | `shiganshina` |
| `episode` | partial | `S1` for all of season 1, `S4E28` for one episode |

```
GET http://localhost:3000/episodes?episode=S1
```

```json
{
  "info": {
    "count": 25,
    "pages": 2,
    "next_page": "http://localhost:3000/episodes?episode=S1&page=2",
    "prev_page": null
  },
  "results": [
    // S1E01, S1E02, ...
  ]
}
```

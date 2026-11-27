# Titans

The nine titans on 1 page. [Back to docs](README.md)

## Schema

| Key | Type | Description |
| --- | --- | --- |
| `id` | int | The titan's id. |
| `name` | string | The titan's name. |
| `img` | string | URL of the titan's image. |
| `height` | string | The titan's height. |
| `abilities` | string[] | The titan's abilities. |
| `current_inheritor` | string | URL of the titan's current inheritor. |
| `former_inheritors` | string[] | URLs of the titan's former inheritors. |
| `allegiance` | string | `Eldia`, `Marley`, or `None`. |

## Get all titans

```
GET http://localhost:3000/titans
```

```json
{
  "info": {
    "count": 9,
    "pages": 1,
    "next_page": null,
    "prev_page": null
  },
  "results": [
    {
      "id": 1,
      "name": "Attack Titan",
      "img": "https://static.wikia.nocookie.net/shingekinokyojin/images/a/ae/Attack_Titan_%28Anime%29_character_image_%28Eren_Jaeger%29.png/revision/latest/scale-to-width-down/350?cb=20170513212951",
      "height": "15m",
      "abilities": ["Future memory inheritance"],
      "current_inheritor": "http://localhost:3000/characters/188",
      "former_inheritors": [
        "http://localhost:3000/characters/160",
        "http://localhost:3000/characters/98"
      ],
      "allegiance": "Eldia"
    },
    // ...
  ]
}
```

## Get a single titan

```
GET http://localhost:3000/titans/1
```

Returns one titan object, like the Attack Titan above.

## Get multiple titans

```
GET http://localhost:3000/titans/1,3
```

Returns an array of titan objects, ordered by id.

## Filter titans

| Parameter | Match | Example values |
| --- | --- | --- |
| `name` | partial | `armored` |
| `allegiance` | exact | `eldia`, `marley`, `none` |

```
GET http://localhost:3000/titans?allegiance=marley
```

```json
{
  "info": {
    "count": 4,
    "pages": 1,
    "next_page": null,
    "prev_page": null
  },
  "results": [
    // Armored Titan, Female Titan, Jaw Titan, Cart Titan
  ]
}
```

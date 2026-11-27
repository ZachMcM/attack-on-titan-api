# Attack on Titan API docs

The API runs on your machine. See the [main README](../README.md) to start it, then send requests to:

```
http://localhost:3000
```

Set `PORT` to use a different port. Every endpoint is a `GET` request and returns JSON.

## Resources

| Resource | Count | Docs |
| --- | --- | --- |
| Characters | 201 | [characters.md](characters.md) |
| Episodes | 88 | [episodes.md](episodes.md) |
| Locations | 36 | [locations.md](locations.md) |
| Organizations | 17 | [organizations.md](organizations.md) |
| Titans | 9 | [titans.md](titans.md) |

The root URL lists them:

```
GET http://localhost:3000
```

```json
{
  "characters": "http://localhost:3000/characters",
  "episodes": "http://localhost:3000/episodes",
  "locations": "http://localhost:3000/locations",
  "organizations": "http://localhost:3000/organizations",
  "titans": "http://localhost:3000/titans"
}
```

## Requests

Each resource supports the same four kinds of request. Characters are used as the example here.

| Request | Example | Returns |
| --- | --- | --- |
| All | `/characters` | A paginated list |
| One by id | `/characters/188` | A single object |
| Several by id | `/characters/188,1` | An array, in id order |
| Filtered | `/characters?status=alive&occupation=soldier` | A paginated list |

A request for ids that don't exist returns `[]`.

Filters combine with `&`. Filters on names and places match any part of the value, and filters on fixed values (status, gender, allegiance) need the full value. Neither is case-sensitive. Each resource page lists which is which.

## Pagination

List responses hold at most 20 results. Pass `page` to choose a page. The `info` object describes the full result set:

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
    // ...
  ]
}
```

`next_page` and `prev_page` keep any filters you passed, and are `null` when there is no such page. A page past the end returns an empty `results` array.

## Links between resources

Fields that point at another resource hold its URL on your server, for example `"current_inheritor": "http://localhost:3000/characters/188"`. In the data files these are stored as paths (`/characters/188`), and the server adds the host when it responds.

Values that aren't in the API stay as plain text, like `"Unnamed grandmother"` in a list of relatives.

## Data source

The data was scraped from the [Attack on Titan Wiki](https://attackontitan.fandom.com/wiki/Attack_on_Titan_Wiki) with [cheerio](https://cheerio.js.org/). Image URLs point at the wiki's CDN. Missing values are the string `"unknown"`.

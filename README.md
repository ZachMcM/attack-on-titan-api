![the rumbling](public/The-Rumbling.avif)

# Attack on Titan API

A REST API for characters, episodes, locations, organizations, and titans from Attack on Titan. It used to be hosted at attackontitanapi.com. Now you run it yourself: clone the repo and start the server. All the data is JSON files in [`data/`](data), so you can also read those directly without running anything.

## Run it

You need Node.js 18 or newer.

```sh
git clone https://github.com/ZachMcM/attack-on-titan-api.git
cd attack-on-titan-api
npm install
npm start
```

The API is then at http://localhost:3000. Set `PORT` to change the port:

```sh
PORT=8080 npm start
```

## Docs

See [`docs/`](docs/README.md) for every endpoint, filter, and response shape.

## Data

The data was scraped from the [Attack on Titan Wiki](https://attackontitan.fandom.com/wiki/Attack_on_Titan_Wiki). Attack on Titan was created by Hajime Isayama. The data and images belong to their respective owners, and this project claims no ownership of them.

Fixes to the data are welcome as pull requests against the files in `data/`.

## License

[MIT](LICENSE)

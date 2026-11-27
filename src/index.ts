import express from "express";
import cors from "cors";

import { baseUrl, buildResponse, filterByID, getResource } from "./dataMethods";
import { Character, Episode, Location, Organization, Resource, Titan } from "./types";

type Filters<T> = Record<string, (item: T, value: string) => boolean>;

const equals = (field: string | null, value: string) =>
  field?.toLowerCase() === value.toLowerCase();

const contains = (field: string | null, value: string) =>
  field?.toLowerCase().includes(value.toLowerCase()) ?? false;

const app = express();
app.use(cors());

const endpoints: string[] = [];

const serve = <T extends Resource>(name: string, filters: Filters<T>) => {
  endpoints.push(name);

  app.get(`/${name}/:id`, (req, res) => {
    const items = filterByID(req, getResource<T>(name, req));
    res.json(items.length === 1 ? items[0] : items);
  });

  app.get(`/${name}`, (req, res) => {
    let items = getResource<T>(name, req);
    for (const [param, test] of Object.entries(filters)) {
      const value = req.query[param];
      if (typeof value === "string") {
        items = items.filter((item) => test(item, value));
      }
    }
    res.json(buildResponse(req, items));
  });
};

serve<Character>("characters", {
  name: (c, v) => contains(c.name, v),
  gender: (c, v) => equals(c.gender, v),
  status: (c, v) => equals(c.status, v),
  occupation: (c, v) => equals(c.occupation, v),
});

serve<Episode>("episodes", {
  name: (e, v) => contains(e.name, v),
  episode: (e, v) => contains(e.episode, v),
});

serve<Location>("locations", {
  name: (l, v) => contains(l.name, v),
  territory: (l, v) => contains(l.territory, v),
  region: (l, v) => contains(l.region, v),
});

serve<Organization>("organizations", {
  name: (o, v) => contains(o.name, v),
  affiliation: (o, v) => contains(o.affiliation, v),
});

serve<Titan>("titans", {
  name: (t, v) => contains(t.name, v),
  allegiance: (t, v) => equals(t.allegiance, v),
});

app.get("/", (req, res) => {
  const base = baseUrl(req);
  res.json(Object.fromEntries(endpoints.map((name) => [name, `${base}/${name}`])));
});

const port = process.env.PORT ?? 3000;
app.listen(port, () => {
  console.log(`Attack on Titan API running at http://localhost:${port}`);
});

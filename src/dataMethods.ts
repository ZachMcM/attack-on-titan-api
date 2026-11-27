import fs from "node:fs";
import path from "node:path";
import { Request } from "express";

import { DataResponse, Resource } from "./types";

const PAGE_SIZE = 20;

const dataDir = path.join(__dirname, "..", "data");

export const baseUrl = (req: Request) => `${req.protocol}://${req.get("host")}`;

// Cross-references are stored as paths like "/characters/1" and returned as absolute URLs on this server.
export const getResource = <T extends Resource>(name: string, req: Request): T[] => {
  const base = baseUrl(req);
  const raw = fs.readFileSync(path.join(dataDir, `${name}.json`), "utf-8");
  return JSON.parse(raw, (_key, value) =>
    typeof value === "string" && value.startsWith("/") ? base + value : value
  );
};

export const filterByID = <T extends Resource>(req: Request, items: T[]): T[] => {
  const ids = req.params.id.split(",").map(Number);
  return items.filter((item) => ids.includes(item.id));
};

export const buildResponse = <T>(req: Request, items: T[]): DataResponse<T> => {
  const pages = Math.ceil(items.length / PAGE_SIZE);
  const page = Math.max(1, Math.floor(Number(req.query.page)) || 1);
  const start = (page - 1) * PAGE_SIZE;

  const pageUrl = (n: number) => {
    const url = new URL(req.originalUrl, baseUrl(req));
    url.searchParams.set("page", String(n));
    return url.toString();
  };

  return {
    info: {
      count: items.length,
      pages,
      next_page: page < pages ? pageUrl(page + 1) : null,
      prev_page: page > 1 && page <= pages ? pageUrl(page - 1) : null,
    },
    results: items.slice(start, start + PAGE_SIZE),
  };
};

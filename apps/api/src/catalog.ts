import { json, Router, type ErrorRequestHandler } from "express";
import {
  CatalogInputError,
  isUuid,
  launchFields,
  launchSiteFields,
  operatorFields,
  validateInput,
} from "./catalog-input.js";
import { prisma } from "./db.js";
import { Prisma } from "./generated/prisma/client.js";

const notFound = { error: "Not found" };
const launchRelations = { launchSite: true, operator: true } as const;
const jsonBody = json({ limit: "32kb" });

async function validateLaunchReferences(data: { launchSiteId?: string; operatorId?: string }) {
  const { launchSiteId, operatorId } = data;
  const [site, operator] = await Promise.all([
    launchSiteId === undefined ? true : prisma.launchSite.findUnique({
      where: { id: launchSiteId },
      select: { id: true },
    }),
    operatorId === undefined ? true : prisma.operator.findUnique({
      where: { id: operatorId },
      select: { id: true },
    }),
  ]);

  const fieldErrors: Record<string, string> = {};
  if (!site) {
    fieldErrors.launchSiteId = "Стартовая площадка не найдена.";
  }
  if (!operator) {
    fieldErrors.operatorId = "Оператор не найден.";
  }
  if (Object.keys(fieldErrors).length > 0) {
    throw new CatalogInputError("Проверьте связанные записи.", fieldErrors);
  }
}

export const catalogRouter = Router();

catalogRouter.use((_request, response, next) => {
  response.set("Cache-Control", "no-store");
  next();
});

catalogRouter.param("id", (_request, response, next, id: string) => {
  if (!isUuid(id)) {
    response.status(404).json(notFound);
    return;
  }

  next();
});

catalogRouter.get("/launches", async (_request, response) => {
  const launches = await prisma.launch.findMany({
    include: launchRelations,
    orderBy: [{ launchDate: "desc" }, { id: "asc" }],
  });
  response.json(launches);
});

catalogRouter.head("/launches/:id", async (request, response) => {
  const launch = await prisma.launch.findUnique({
    where: { id: request.params.id },
    select: { id: true },
  });
  response.status(launch ? 200 : 404).end();
});

catalogRouter.get("/launches/:id", async (request, response) => {
  const launch = await prisma.launch.findUnique({
    where: { id: request.params.id },
    include: launchRelations,
  });
  response.status(launch ? 200 : 404).json(launch ?? notFound);
});

catalogRouter.post("/launches", jsonBody, async (request, response) => {
  const data = validateInput(request.body, launchFields);
  await validateLaunchReferences(data);
  const launch = await prisma.launch.create({ data, include: launchRelations });
  response.location(`${request.baseUrl}/launches/${launch.id}`).status(201).json(launch);
});

catalogRouter.patch("/launches/:id", jsonBody, async (request, response) => {
  const data = validateInput(request.body, launchFields, true);
  await validateLaunchReferences(data);
  const launch = await prisma.launch.update({
    where: { id: request.params.id },
    data,
    include: launchRelations,
  });
  response.json(launch);
});

catalogRouter.get("/launch-sites", async (_request, response) => {
  const launchSites = await prisma.launchSite.findMany({
    orderBy: [{ name: "asc" }, { id: "asc" }],
  });
  response.json(launchSites);
});

catalogRouter.get("/launch-sites/:id", async (request, response) => {
  const launchSite = await prisma.launchSite.findUnique({
    where: { id: request.params.id },
  });
  response.status(launchSite ? 200 : 404).json(launchSite ?? notFound);
});

catalogRouter.post("/launch-sites", jsonBody, async (request, response) => {
  const data = validateInput(request.body, launchSiteFields);
  const launchSite = await prisma.launchSite.create({ data });
  response.location(`${request.baseUrl}/launch-sites/${launchSite.id}`).status(201).json(launchSite);
});

catalogRouter.patch("/launch-sites/:id", jsonBody, async (request, response) => {
  const data = validateInput(request.body, launchSiteFields, true);
  const launchSite = await prisma.launchSite.update({ where: { id: request.params.id }, data });
  response.json(launchSite);
});

catalogRouter.get("/operators", async (_request, response) => {
  const operators = await prisma.operator.findMany({
    orderBy: [{ name: "asc" }, { id: "asc" }],
  });
  response.json(operators);
});

catalogRouter.get("/operators/:id", async (request, response) => {
  const operator = await prisma.operator.findUnique({
    where: { id: request.params.id },
  });
  response.status(operator ? 200 : 404).json(operator ?? notFound);
});

catalogRouter.post("/operators", jsonBody, async (request, response) => {
  const data = validateInput(request.body, operatorFields);
  const operator = await prisma.operator.create({ data });
  response.location(`${request.baseUrl}/operators/${operator.id}`).status(201).json(operator);
});

catalogRouter.patch("/operators/:id", jsonBody, async (request, response) => {
  const data = validateInput(request.body, operatorFields, true);
  const operator = await prisma.operator.update({ where: { id: request.params.id }, data });
  response.json(operator);
});

function bodyParserErrorType(error: unknown) {
  return typeof error === "object" && error !== null && "type" in error && typeof error.type === "string"
    ? error.type
    : undefined;
}

const handleCatalogError: ErrorRequestHandler = (error: unknown, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof URIError) {
    response.status(404).json(notFound);
    return;
  }

  if (error instanceof CatalogInputError) {
    response.status(400).json({ error: error.message, fieldErrors: error.fieldErrors });
    return;
  }

  const bodyError = bodyParserErrorType(error);

  if (bodyError === "entity.parse.failed") {
    response.status(400).json({ error: "Некорректный JSON." });
    return;
  }

  if (bodyError === "entity.too.large") {
    response.status(413).json({ error: "Запрос превышает допустимый размер." });
    return;
  }

  if (bodyError === "charset.unsupported" || bodyError === "encoding.unsupported") {
    response.status(415).json({ error: "Кодировка запроса не поддерживается." });
    return;
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2025") {
      response.status(404).json(notFound);
      return;
    }
    if (error.code === "P2003") {
      response.status(400).json({ error: "Выберите существующие площадку и оператора." });
      return;
    }
  }

  console.error("Catalog request failed", error);
  response.status(500).json({ error: "Internal server error" });
};

catalogRouter.use(handleCatalogError);

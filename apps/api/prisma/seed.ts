import { prisma } from "../src/db.js";
import { LaunchStatus } from "../src/generated/prisma/enums.js";

const polarSiteId = "62af62aa-06a0-4b2c-9f62-de7f1c1c5170";
const coastalSiteId = "9a242c8a-9b99-4c80-a597-dccd763d8ce5";
const orbitOperatorId = "15b7c301-44f1-4596-9e03-ddabbb59a15b";
const horizonOperatorId = "63ba722a-e58f-4e16-9514-4dafe161ca6c";

try {
  const [sites, operators, launches] = await prisma.$transaction([
    prisma.launchSite.createMany({
      skipDuplicates: true,
      data: [
        {
          id: polarSiteId,
          name: "Космодром «Полярный»",
          location: "Архангельская область, Россия",
          description: "Стартовая площадка для вывода спутников на полярные орбиты.",
        },
        {
          id: coastalSiteId,
          name: "Стартовый комплекс «Атлантика»",
          location: "Бретань, Франция",
          description: "Прибрежный комплекс для запусков лёгких ракет-носителей.",
        },
      ],
    }),
    prisma.operator.createMany({
      skipDuplicates: true,
      data: [
        {
          id: orbitOperatorId,
          name: "Орбита",
          country: "Россия",
          description: "Оператор запусков малых спутников для университетов.",
        },
        {
          id: horizonOperatorId,
          name: "Horizon Space",
          country: "Франция",
          description: "Оператор запусков спутников наблюдения за Землёй.",
        },
      ],
    }),
    prisma.launch.createMany({
      skipDuplicates: true,
      data: [
        {
          id: "16160675-364f-4a2d-b997-21a1369ee03c",
          name: "Маяк-1",
          launchDate: new Date("2026-03-16T08:30:00Z"),
          status: LaunchStatus.SUCCESS,
          rocket: "Север-1",
          description: "Первый демонстрационный запуск университетского спутника связи.",
          launchSiteId: polarSiteId,
          operatorId: orbitOperatorId,
        },
        {
          id: "1c6812a5-ff93-4332-9862-3ee011064097",
          name: "Панорама-2",
          launchDate: new Date("2026-07-08T14:15:00Z"),
          status: LaunchStatus.PARTIAL_FAILURE,
          rocket: "Horizon Light",
          description: "Спутник наблюдения вышел на орбиту ниже расчётной.",
          launchSiteId: coastalSiteId,
          operatorId: horizonOperatorId,
        },
        {
          id: "c1fd7717-98db-4a0f-87fd-95c3bb2dbd60",
          name: "Маяк-2",
          launchDate: new Date("2027-06-11T11:00:00Z"),
          status: LaunchStatus.PLANNED,
          rocket: "Север-1",
          description: "Запланированный запуск второго спутника для проверки каналов связи.",
          launchSiteId: polarSiteId,
          operatorId: orbitOperatorId,
        },
      ],
    }),
  ]);

  console.log(
    `Добавлено площадок: ${sites.count}, операторов: ${operators.count}, запусков: ${launches.count}.`,
  );
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}

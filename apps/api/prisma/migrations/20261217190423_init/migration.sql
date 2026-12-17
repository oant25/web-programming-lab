-- CreateEnum
CREATE TYPE "LaunchStatus" AS ENUM ('PLANNED', 'SUCCESS', 'PARTIAL_FAILURE', 'FAILED', 'CANCELLED');

-- CreateTable
CREATE TABLE "Launch" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "launchDate" TIMESTAMPTZ(3) NOT NULL,
    "status" "LaunchStatus" NOT NULL,
    "rocket" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "launchSiteId" UUID NOT NULL,
    "operatorId" UUID NOT NULL,

    CONSTRAINT "Launch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LaunchSite" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "LaunchSite_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Operator" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "Operator_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Launch_launchDate_idx" ON "Launch"("launchDate");

-- CreateIndex
CREATE INDEX "Launch_launchSiteId_idx" ON "Launch"("launchSiteId");

-- CreateIndex
CREATE INDEX "Launch_operatorId_idx" ON "Launch"("operatorId");

-- AddForeignKey
ALTER TABLE "Launch" ADD CONSTRAINT "Launch_launchSiteId_fkey" FOREIGN KEY ("launchSiteId") REFERENCES "LaunchSite"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Launch" ADD CONSTRAINT "Launch_operatorId_fkey" FOREIGN KEY ("operatorId") REFERENCES "Operator"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

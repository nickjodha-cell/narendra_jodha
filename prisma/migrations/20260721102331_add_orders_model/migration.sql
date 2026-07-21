/*
  Warnings:

  - You are about to drop the column `amount` on the `Order` table. All the data in the column will be lost.
  - Added the required column `businessUnit` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `commitmentMonth` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `employeeName` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `expectedInvoice` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `orderDate` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `orderValue` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `program` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Order" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "orderNumber" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "employeeName" TEXT NOT NULL DEFAULT 'Unknown',
    "program" TEXT NOT NULL DEFAULT 'General',
    "businessUnit" TEXT NOT NULL DEFAULT 'Corporate',
    "orderDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "orderValue" REAL NOT NULL DEFAULT 0,
    "expectedInvoice" REAL NOT NULL DEFAULT 0,
    "commitmentMonth" TEXT NOT NULL DEFAULT 'January',
    "probability" INTEGER NOT NULL DEFAULT 50,
    "status" TEXT NOT NULL DEFAULT 'Pending',
    "marginPercent" REAL NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Order" (
  "createdAt",
  "customerName",
  "id",
  "orderNumber",
  "status",
  "updatedAt",
  "orderValue"
) SELECT
  "createdAt",
  "customerName",
  "id",
  "orderNumber",
  "status",
  "updatedAt",
  COALESCE("amount", 0)
FROM "Order";
DROP TABLE "Order";
ALTER TABLE "new_Order" RENAME TO "Order";
CREATE UNIQUE INDEX "Order_orderNumber_key" ON "Order"("orderNumber");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

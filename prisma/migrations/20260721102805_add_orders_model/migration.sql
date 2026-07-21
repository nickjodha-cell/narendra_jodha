-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Order" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "orderNumber" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "employeeName" TEXT NOT NULL,
    "program" TEXT NOT NULL,
    "businessUnit" TEXT NOT NULL,
    "orderDate" DATETIME NOT NULL,
    "orderValue" REAL NOT NULL,
    "expectedInvoice" REAL NOT NULL,
    "commitmentMonth" TEXT NOT NULL,
    "probability" INTEGER NOT NULL DEFAULT 50,
    "status" TEXT NOT NULL DEFAULT 'Pending',
    "marginPercent" REAL NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Order" ("businessUnit", "commitmentMonth", "createdAt", "customerName", "employeeName", "expectedInvoice", "id", "marginPercent", "orderDate", "orderNumber", "orderValue", "probability", "program", "status", "updatedAt") SELECT "businessUnit", "commitmentMonth", "createdAt", "customerName", "employeeName", "expectedInvoice", "id", "marginPercent", "orderDate", "orderNumber", "orderValue", "probability", "program", "status", "updatedAt" FROM "Order";
DROP TABLE "Order";
ALTER TABLE "new_Order" RENAME TO "Order";
CREATE UNIQUE INDEX "Order_orderNumber_key" ON "Order"("orderNumber");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

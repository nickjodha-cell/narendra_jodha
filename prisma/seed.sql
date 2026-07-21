DELETE FROM Employee;
DELETE FROM Customer;
DELETE FROM "Order";
DELETE FROM Invoice;
DELETE FROM Collection;
DELETE FROM Expense;
DELETE FROM Target;

INSERT INTO Employee (name,email,role,department,status,hireDate,createdAt,updatedAt) VALUES ('Alicia Lane','alicia@bizpulse.com','Operations Lead','Operations','Active','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Employee (name,email,role,department,status,hireDate,createdAt,updatedAt) VALUES ('Marcus Reed','marcus@bizpulse.com','Finance Manager','Finance','Active','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Employee (name,email,role,department,status,hireDate,createdAt,updatedAt) VALUES ('Nina Patel','nina@bizpulse.com','Account Executive','Sales','Active','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');

INSERT INTO Customer (name,email,company,phone,tier,status,createdAt,updatedAt) VALUES ('Harbor & Co.','ops@harbor.co','Harbor & Co.','+1 555 1020','Enterprise','Active','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Customer (name,email,company,phone,tier,status,createdAt,updatedAt) VALUES ('Northwind Labs','billing@northwindlabs.io','Northwind Labs','+1 555 1030','Growth','Active','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Customer (name,email,company,phone,tier,status,createdAt,updatedAt) VALUES ('Blue Peak Group','finance@bluepeak.group','Blue Peak Group','+1 555 1040','Standard','Active','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');

INSERT INTO "Order" (orderNumber,customerName,amount,status,createdAt,updatedAt) VALUES ('ORD-1001','Harbor & Co.',12500,'Completed','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO "Order" (orderNumber,customerName,amount,status,createdAt,updatedAt) VALUES ('ORD-1002','Northwind Labs',9300,'Pending','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO "Order" (orderNumber,customerName,amount,status,createdAt,updatedAt) VALUES ('ORD-1003','Blue Peak Group',6400,'Completed','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');

INSERT INTO Invoice (invoiceNumber,customerName,amount,status,dueDate,createdAt,updatedAt) VALUES ('INV-2001','Harbor & Co.',12500,'Paid','2026-07-28T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Invoice (invoiceNumber,customerName,amount,status,dueDate,createdAt,updatedAt) VALUES ('INV-2002','Northwind Labs',9300,'Open','2026-08-10T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Invoice (invoiceNumber,customerName,amount,status,dueDate,createdAt,updatedAt) VALUES ('INV-2003','Blue Peak Group',6400,'Overdue','2026-07-05T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');

INSERT INTO Collection (reference,customerName,amount,status,collectedAt,createdAt,updatedAt) VALUES ('COL-3001','Harbor & Co.',9800,'Received','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Collection (reference,customerName,amount,status,collectedAt,createdAt,updatedAt) VALUES ('COL-3002','Northwind Labs',4200,'Pending','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Collection (reference,customerName,amount,status,collectedAt,createdAt,updatedAt) VALUES ('COL-3003','Blue Peak Group',3100,'Received','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');

INSERT INTO Expense (title,category,amount,status,expenseDate,createdAt,updatedAt) VALUES ('Cloud Hosting','Technology',2800,'Approved','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Expense (title,category,amount,status,expenseDate,createdAt,updatedAt) VALUES ('Team Travel','Operations',1950,'Pending','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Expense (title,category,amount,status,expenseDate,createdAt,updatedAt) VALUES ('Marketing Event','Sales',3200,'Approved','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');

INSERT INTO Target (metric,targetValue,actualValue,period,createdAt,updatedAt) VALUES ('Revenue',300000,284300,'July','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Target (metric,targetValue,actualValue,period,createdAt,updatedAt) VALUES ('Collections',220000,198400,'July','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Target (metric,targetValue,actualValue,period,createdAt,updatedAt) VALUES ('Profit',90000,76120,'July','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');
INSERT INTO Target (metric,targetValue,actualValue,period,createdAt,updatedAt) VALUES ('Outstanding',20000,24900,'July','2026-01-15T00:00:00.000Z','2026-01-15T00:00:00.000Z');

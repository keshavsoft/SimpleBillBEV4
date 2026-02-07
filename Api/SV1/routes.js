import express from 'express';

const router = express.Router();

import { router as routerFromItemsTable } from "./ItemsTable/routes.js";
import { router as routerFromMasterBuyers } from "./MasterBuyers/routes.js";
import { router as routerFromMasterItems } from "./MasterItems/routes.js";
import { router as routerFromBillsTable } from "./BillsTable/routes.js";

router.use("/ItemsTable", routerFromItemsTable);
router.use("/MasterBuyers", routerFromMasterBuyers);
router.use("/MasterItems", routerFromMasterItems);
router.use("/BillsTable", routerFromBillsTable);

export { router };
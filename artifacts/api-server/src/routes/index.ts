import { Router, type IRouter } from "express";
import healthRouter from "./health";
import newsRouter from "./news";
import staffRouter from "./staff";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use(newsRouter);
router.use(staffRouter);
router.use(contactRouter);

export default router;

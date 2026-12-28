import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.middleware.js';
import { authorize } from '../../middlewares/authorize.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { analyticsController } from './analytic.controller.js';
import {
  breakdownQuerySchema,
  revenueQuerySchema,
  salesQuerySchema,
  topProductsQuerySchema,
} from './analytic.validation.js';

export const analyticRoutes = Router();

analyticRoutes.use(authenticate, authorize('admin'));

analyticRoutes.get('/sales', validate({ query: salesQuerySchema }), analyticsController.sales);
analyticRoutes.get('/revenue', validate({ query: revenueQuerySchema }), analyticsController.revenue);
analyticRoutes.get('/brands', validate({ query: breakdownQuerySchema }), analyticsController.brands);
analyticRoutes.get('/categories', validate({ query: breakdownQuerySchema }), analyticsController.categories);
analyticRoutes.get('/top-products', validate({ query: topProductsQuerySchema }), analyticsController.topProducts);
analyticRoutes.get('/payments', analyticsController.payments);
analyticRoutes.get('/profit', analyticsController.profit);
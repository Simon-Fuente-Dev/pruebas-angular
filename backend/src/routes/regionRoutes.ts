import {Router} from 'express'
import * as regionController from '../controller/regionController';
const router = Router();


/**
 * @swagger
 * /regiones/obtenerRegiones:
 * get:
 * summary: Retorna la lista de regiones
 * description: Obtiene todas las regiones o filtra por nombre si se envía el parámetro 'nombre'.
 * parameters:
 * - in: query
 * name: nombre
 * schema:
 * type: string
 * description: Nombre de la región a buscar
 * responses:
 * 200:
 * description: Una lista de regiones.
 */
router.get('/obtenerRegiones', regionController.retornarRegiones)

export default router;
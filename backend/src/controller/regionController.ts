import { Request, Response } from 'express';
import {RegionDto, Regiones} from "../dto/regionDto";

export const retornarRegiones = (req: Request, res: Response) => {
    res.json(Regiones)
}
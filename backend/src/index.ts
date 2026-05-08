import express, {Request, Response} from "express"
import cors from "cors"
import swaggerUi from 'swagger-ui-express';
import regionRoutes from "./routes/regionRoutes";
import swaggerJsdoc from 'swagger-jsdoc';

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Regiones de Chile',
      version: '1.0.0',
      description: 'Documentación de mi API de regiones para el proyecto de Angular',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
  },  apis: ['./src/routes/*.ts', './src/controller/*.ts'], 
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/regiones',regionRoutes)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
  console.log(`Documentación en http://localhost:${PORT}/api-docs`);
});
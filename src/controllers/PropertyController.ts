import DocumentNull from '../errors/DocumentNull.js';
import PropertiesNotFound from '../errors/PropertiesNotFound.js';
import ResponseDTO from '../models/dto/ResponseDTO.js';
import PropertyService from '../services/PropertyService.js';
import { Request, Response } from 'express';

export default class PropertyController {
    private service: PropertyService;

    constructor(service: PropertyService) {
        this.service = service;
    }

    /**
     * @swagger
     * /api/v1/properties:
     *   get:
     *     summary: Retorna todos os imóveis
     *     tags: [Properties]
     *     responses:
     *       200:
     *         description: Lista de imóveis retornada com sucesso
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 type: object
     *                 properties:
     *                   _id:
     *                     type: string
     *                     example: "68f28ad5ca07d25475cebea4"
     *                   name:
     *                     type: string
     *                     example: "Penthouse Ipanema"
     *                   location:
     *                     type: string
     *                     example: "Rio de Janeiro, RJ"
     *                   description:
     *                     type: string
     *                     example: "Cobertura de luxo com vista panorâmica para a praia de Ipanema. Localização privilegiada no coração do Rio de Janeiro com acesso aos melhores pontos turísticos."
     *                   price:
     *                     type: number
     *                     example: 1200
     *                   rating:
     *                     type: number
     *                     example: 5
     *                   liked:
     *                     type: boolean
     *                     example: false
     *                   img:
     *                     type: string
     *                     example: "./src/assets/images/highlights/florianopolis_highlight.png"
     *                   label:
     *                     type: string
     *                     example: "Luxo Urbano"
     */
    public getAllProperties = async (
        req: Request,
        res: Response,
    ): Promise<Response> => {
        try {
            const page: number = Number(req.query.page) || 1;
            const limit: number = Number(req.query.limit) || 10;
            const skip = (page - 1) * limit;

            const { all, count } = await this.service.getAllProperties(
                skip,
                limit,
            );

            const response = new ResponseDTO(
                all,
                count,
                page,
                limit,
                Math.ceil(count / limit),
                page * limit < count,
                page > 1,
            ).createResponse();
            return res.status(200).json(response);
        } catch (error) {
            if (error instanceof DocumentNull)
                return res
                    .status(404)
                    .json({ message: 'Nenhum registro encontrado.' });

            if (error instanceof PropertiesNotFound)
                return res
                    .status(500)
                    .json({ message: 'Repositório não retornou dados.' });

            return res
                .status(500)
                .json({ message: 'Erro interno no servidor.' });
        }
    };

    /**
     * @swagger
     * /api/v1/properties/{id}:
     *   get:
     *     summary: Retorna um imóvel específico pelo ID
     *     tags: [Properties]
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         description: ID do imóvel a ser retornado
     *         schema:
     *           type: string
     *           example: 68f28ad5ca07d25475cebea4
     *     responses:
     *       200:
     *         description: Imóvel retornado com sucesso
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 type: object
     *                 properties:
     *                   _id:
     *                     type: string
     *                     example: "68f28ad5ca07d25475cebea4"
     *                   name:
     *                     type: string
     *                     example: "Penthouse Ipanema"
     *                   location:
     *                     type: string
     *                     example: "Rio de Janeiro, RJ"
     *                   description:
     *                     type: string
     *                     example: "Cobertura de luxo com vista panorâmica para a praia de Ipanema. Localização privilegiada no coração do Rio de Janeiro com acesso aos melhores pontos turísticos."
     *                   price:
     *                     type: number
     *                     example: 1200
     *                   rating:
     *                     type: number
     *                     example: 5
     *                   liked:
     *                     type: boolean
     *                     example: false
     *                   img:
     *                     type: string
     *                     example: "./src/assets/images/highlights/florianopolis_highlight.png"
     *                   label:
     *                     type: string
     *                     example: "Luxo Urbano"
     *       404:
     *         description: Imóvel não encontrado
     *       500:
     *         description: Erro interno do servidor. Não foi possível processa a solicitação.
     */
    public getPropertyById = async (
        req: Request,
        res: Response,
    ): Promise<Response> => {
        try {
            const { id } = req.params;
            if (id) {
                const property = await this.service.getPropertyById(
                    id as string,
                );
                return res.status(200).json({ properties: property });
            } else {
                return res
                    .status(404)
                    .json({ error: 'Imóvel não encontrado.' });
            }
        } catch (error) {
            return res.status(500).json({
                error: 'Nao foi possivel processar a busca.',
            });
        }
    };
}

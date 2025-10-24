import { Request, Response } from 'express';
import DiscoModel from '../models/DiscoModel';

class DiscoController {

  // CREATE
  public async create(req: Request, res: Response): Promise<Response> {
    try {
      const novoDisco = await DiscoModel.create(req.body);
      return res.status(201).json(novoDisco);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  }

  // READ (todos)
  public async findAll(req: Request, res: Response): Promise<Response> {
    try {
      const discos = await DiscoModel.find();
      return res.status(200).json(discos);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  // READ 
  public async findOne(req: Request, res: Response): Promise<Response> {
    try {
      const disco = await DiscoModel.findById(req.params.id);
      if (!disco) {
        return res.status(404).json({ error: 'Disco não encontrado' });
      }
      return res.status(200).json(disco);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  // UPDATE
  public async update(req: Request, res: Response): Promise<Response> {
    try {
      const discoAtualizado = await DiscoModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true } // Retorna o documento atualizado
      );
      if (!discoAtualizado) {
        return res.status(404).json({ error: 'Disco não encontrado para atualizar' });
      }
      return res.status(200).json(discoAtualizado);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  }

  // DELETE
  public async delete(req: Request, res: Response): Promise<Response> {
    try {
      const discoDeletado = await DiscoModel.findByIdAndDelete(req.params.id);
      if (!discoDeletado) {
        return res.status(404).json({ error: 'Disco não encontrado para deletar' });
      }
      return res.status(200).json({ message: 'Disco deletado com sucesso' });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }
}

export default new DiscoController();
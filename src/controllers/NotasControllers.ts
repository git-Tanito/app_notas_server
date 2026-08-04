import { body } from "express-validator";
import { Request, Response } from "express";
import NotasApp from "../models/Notas";

export const crearnota = async (req: Request, res: Response) => {
  try {
    const nota = await NotasApp.create(req.body);
    res.json({ data: nota });
  } catch (error) {
    console.log(error);
  }
};

export const getAllNotas = async (req: Request, res: Response) => {
  try {
    const notas = await NotasApp.find({});
    res.json(notas);
  } catch (error) {
    console.log(error);
  }
};

export const getAllNotasById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const notas = await NotasApp.findById(id);
    if (!notas) {
      const error = new Error("Nota no econtrado");
      return res.status(404).json({ error: error.message });
    }
    res.json(notas);
  } catch (error) {
    console.log(error);
  }
};

export const updatenotasByid = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const notas = await NotasApp.findByIdAndUpdate(id, req.body);

    if (!notas) {
      const error = new Error("Nota no encontrada");
      return res.status(404).json({ error: error.message });
    }
    await notas.save();
    res.json("Nota Actulizada");
  } catch (error) {
    console.log(error);
  }
};
export const updateFavorite = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const notas = await NotasApp.findById(id);
    if (!notas) {
      return res.status(404).json;
    }

    notas.favorite = !notas.favorite;

    await notas.save();
    res.json(notas);
  } catch (error) {
    console.log(error);
  }
};

export const delateNotas = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const notas = await NotasApp.findByIdAndDelete(id);
    if (!notas) {
      const error = new Error("Nota no encontrada");
      return res.status(404).json({ error: error.message });
    }
    res.send("Nota eliminada");
  } catch (error) {
    console.log(error);
  }
};

import { Router } from "express";

import {
  crearnota,
  delateNotas,
  getAllNotas,
  getAllNotasById,
  updateFavorite,
  updatenotasByid
} from "../controllers/NotasControllers";
import { handleinputErrors, validarByID, validarCampos } from "../middleware";

export const router = Router();

router.post("/", validarCampos, handleinputErrors, crearnota);
router.get("/", getAllNotas);
router.get("/:id", validarByID, handleinputErrors, getAllNotasById);
router.put(
  "/:id",
  validarByID,
  validarCampos,
  handleinputErrors,
  updatenotasByid
);
router.delete("/:id", validarByID, handleinputErrors, delateNotas);
router.patch("/:id", validarByID, handleinputErrors, updateFavorite);

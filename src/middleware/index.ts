import { Request, Response, NextFunction } from "express";
import { validationResult, body, param } from "express-validator";

export const handleinputErrors = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

export const validarCampos = [
  body("title").trim().notEmpty().withMessage("El titulo es obligatorio"),
  body("subTitle").trim().notEmpty().withMessage("El subtitulo es obligatorio"),
  body("content").trim().notEmpty().withMessage("El Contenido es obligatorio")
];
export const validarByID = param("id").isMongoId().withMessage("Id no valido");

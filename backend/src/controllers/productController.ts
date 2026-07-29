import { Request, Response } from "express";
import prisma from "../prisma/client";

export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = await prisma.product.create({
      data: req.body,
    });

    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({
      message: "Create failed",
      error,
    });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      include: {
        inventory: true,
      },
    });

    return res.json(products);
  } catch (error) {
    return res.status(500).json({
      message: "Fetch failed",
      error,
    });
  }
};

export const updateProduct = async (req: Request, res:Response) => {
  try {
    const id = Number(req.params.id);

    const product = await prisma.product.update({
      where: { id },
      data: req.body,
    });

    return res.json(product);
  } catch (error) {
    return res.status(500).json({
      message: "Update failed",
      error,
    });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    await prisma.product.delete({
      where: { id },
    });

    return res.json({
      message: "Deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Delete failed",
      error,
    });
  }
};
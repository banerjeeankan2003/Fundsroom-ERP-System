import { Request, Response } from "express";
import prisma from "../prisma/client";

export const createCustomer = async (req: Request, res: Response) => {
  try {
    const customer = await prisma.customer.create({
      data: req.body,
    });

    return res.status(201).json(customer);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create customer",
      error,
    });
  }
};

export const getCustomers = async (req: Request, res: Response) => {
  try {
    const customers = await prisma.customer.findMany({
      orderBy: {
        id: "desc",
      },
    });

    return res.json(customers);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch customers",
      error,
    });
  }
};

export const updateCustomer = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const customer = await prisma.customer.update({
      where: { id },
      data: req.body,
    });

    return res.json(customer);
  } catch (error) {
    return res.status(500).json({
      message: "Update failed",
      error,
    });
  }
};

export const deleteCustomer = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    await prisma.customer.delete({
      where: { id },
    });

    return res.json({
      message: "Customer deleted",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Delete failed",
      error,
    });
  }
};
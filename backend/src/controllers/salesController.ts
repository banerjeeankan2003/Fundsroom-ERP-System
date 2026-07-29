import { Request, Response } from "express";
import prisma from "../prisma/client";

export const createChallan = async (req: Request, res: Response) => {
    try {
      const { customerId, items } = req.body;
  
      let totalAmount = 0;
  
      const salesItems = [];
  
      for (const item of items) {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
        });
  
        if (!product) {
          return res.status(404).json({
            message: "Product not found",
          });
        }
  
        totalAmount += Number(product.price) * item.quantity;
  
        salesItems.push({
          productId: item.productId,
          quantity: item.quantity,
          price: Number(product.price),
        });
      }
  
      const challan = await prisma.salesChallan.create({
        data: {
          challanNo: `CH-${Date.now()}`,
          customerId,
          totalAmount,
          items: {
            create: salesItems,
          },
        },
        include: {
          customer: true,
          items: true,
        },
      });
  
      return res.status(201).json(challan);
    } catch (error) {
      return res.status(500).json({
        message: "Failed to create challan",
        error,
      });
    }
  };


export const getChallans = async (req: Request, res: Response) => {
  try {
    const challans = await prisma.salesChallan.findMany({
      include: {
        customer: true,
        items: true,
      },
    });

    return res.json(challans);
  } catch (error) {
    return res.status(500).json(error);
  }
};
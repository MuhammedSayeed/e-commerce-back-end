import { prisma } from "../../config/prisma";
import { catchError } from "../../middleware/catchError";
import slugify from "slugify";

const getAllProducts = catchError(async (req, res) => {
    const products = await prisma.product.findMany({
        include: {
            category: true,
            variants: {
                include: {
                    sizes: true
                }
            }
        }
    })

    res.status(200).json({
        status: "success",
        data: products
    })
})
const getProductById = catchError(async (req, res) => {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
        where: { id: parseInt(id) },
        include: {
            category: true,
            variants: {
                include: {
                    sizes: true
                }
            }
        }
    })

    if (!product) return res.status(404).json({
        status: "false",
        message: "Product not found"
    })

    res.status(200).json({
        status: "success",
        data: product
    })
})
const createProduct = catchError(async (req, res) => {
    const { name, price, description, categoryId, type } = req.body;
    const slug = slugify(name);

    const product = await prisma.product.findUnique({
        where: {
            slug
        }
    })

    if (product) return res.status(201).json({
        status: "false"
    })

    const newProduct = await prisma.product.create({
        data: {
            name,
            slug,
            price,
            description,
            categoryId,
            type
        },
        include: {
            category: true
        }
    })

    res.status(201).json({
        status: "success",
        data: newProduct
    })
})
const deleteProduct = catchError(async (req, res) => {
    const { id } = req.params;

    const deletedProduct = await prisma.product.delete({
        where: { id: parseInt(id) }
    })

    res.status(200).json({
        status: "success",
        data: deletedProduct
    })
})

export {
    createProduct,
    getAllProducts,
    getProductById,
    deleteProduct
}
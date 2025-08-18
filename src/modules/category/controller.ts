import { prisma } from "../../config/prisma";
import { catchError } from "../../middleware/catchError";


const getCategories = catchError(async (req, res) => {
    const categories = await prisma.category.findMany();

    res.status(200).json({
        status: "success",
        data: categories
    })
})
const createCategory = catchError(async (req, res) => {
    const { name } = req.body;

    // check if category already exists
    const category = await prisma.category.findUnique({
        where: {
            name
        }
    })
    if (category) return res.status(201).json({
        status: "false"
    })

    // create category
    const newCategory = await prisma.category.create({
        data: {
            name
        }
    })

    res.status(201).json({
        status: "success",
        data: newCategory
    })
})
const updateCategory = catchError(async (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    const updatedCategory = await prisma.category.update({
        where: { id: parseInt(id) },
        data: { name }
    })

    res.status(200).json({
        status: "success",
        data: updatedCategory
    })
})
const deleteCategory = catchError(async (req, res) => {
    const { id } = req.params;

    const deletedCategory = await prisma.category.delete({
        where: { id: parseInt(id) }
    })

    res.status(200).json({
        status: "success",
        data: deletedCategory
    })
})


export { createCategory, getCategories, updateCategory, deleteCategory }
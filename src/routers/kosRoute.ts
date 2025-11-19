import express from "express"
import { getAllKos, createKos, updateKos, deleteKos, getKosById, getKosByGender } from "../controllers/kosController"
import { verifyCreateKos, verifyUpdateKos } from "../middleware/kosValidation"
import { verifyRole, verifyToken } from "../middleware/authorization"
import uploadFile from "../middleware/kosUpload"
import uploadKosFile from "../middleware/kosUpload"
import { addKosImage, deleteKosImage } from "../controllers/kosImageController"



const app = express()
app.use(express.json())

// Society dan Owner dapat melihat daftar kos
app.get(`/`, [verifyToken, verifyRole(["owner", "society"])], getAllKos)
app.get(`/:id`, [verifyToken, verifyRole(["owner", "society"])], getKosById)

// Hanya Owner yang dapat membuat, update, dan delete kos
app.post(`/create`, [verifyToken, verifyRole(["owner"]), uploadFile.single("kos_picture"), verifyCreateKos], createKos)
app.put(`/update/:id`, [verifyToken, verifyRole(["owner"]), uploadFile.single("kos_picture"), verifyUpdateKos], updateKos)
app.delete(`/delete/:id`, [verifyToken, verifyRole(["owner"])], deleteKos)
app.post(`/gender`, [verifyToken], getKosByGender)




/**
 * @swagger
 * /kos-images:
 *   post:
 *     summary: Add image to kos (owner only)
 */
app.post("/image/:kos_id", [verifyToken, verifyRole(["owner"]), uploadKosFile.single("file")], addKosImage)

/**
 * @swagger
 * /kos-images/{id}:
 *   delete:
 *     summary: Delete kos image (owner only)
 */
app.delete("/delete_image/:id", [verifyToken, verifyRole(["owner"])], deleteKosImage)

export default app

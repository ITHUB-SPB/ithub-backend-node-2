import multer from "multer"
import { randomUUID } from "node:crypto"
import { writeFile } from "node:fs/promises"
import { join } from "node:path"

export const assets = join(import.meta.dirname, "../../assets")
export const upload = multer({ limits: { fileSize: 2 * 1024 * 1024, files: 1 } }).single("image")

export async function saveImage({ buffer, mimetype }: Express.Multer.File) {
    const png = mimetype === "image/png" && buffer.subarray(0, 8).toString("hex") === "89504e470d0a1a0a"
    const jpeg = mimetype === "image/jpeg" && buffer.subarray(0, 3).toString("hex") === "ffd8ff"
    if (!png && !jpeg) return undefined

    const name = `${randomUUID()}.${png ? "png" : "jpg"}`
    await writeFile(join(assets, name), buffer)
    return `/static/${name}`
}

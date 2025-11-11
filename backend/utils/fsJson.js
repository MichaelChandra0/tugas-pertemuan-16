import { promises as fs } from "fs";

/**
 * Membaca file JSON dan mengembalikan hasil parse-nya.
 * Jika file tidak ada atau rusak, kembalikan array kosong.
 */
export async function readJson(filePath) {
  try {
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data || "[]");
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

/**
 * Menulis data ke file JSON dengan format rapi (2 spasi indentasi).
 */
export async function writeJson(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

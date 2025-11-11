import express from "express";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import { fileURLToPath } from "url";
import { readJson, writeJson } from "../utils/fsJson.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();
const DATA_PATH = path.join(__dirname, "..", "data", "kk.json");

// GET all
router.get("/", async (req, res) => {
  const data = await readJson(DATA_PATH);
  res.json(data);
});

// GET by id
router.get("/:id", async (req, res) => {
  const data = await readJson(DATA_PATH);
  const item = data.find((d) => d.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

// CREATE
router.post("/", async (req, res) => {
  const body = req.body;
  if (!body.nomor_kk || !body.kepala_keluarga) {
    return res
      .status(400)
      .json({ error: "nomor_kk dan kepala_keluarga wajib" });
  }
  const data = await readJson(DATA_PATH);
  const newItem = {
    id: uuidv4(),
    nomor_kk: body.nomor_kk,
    kepala_keluarga: body.kepala_keluarga,
    alamat: body.alamat || "",
    rt: body.rt || "",
    rw: body.rw || "",
    anggota: Array.isArray(body.anggota) ? body.anggota : [],
  };
  data.push(newItem);
  await writeJson(DATA_PATH, data);
  res.status(201).json(newItem);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const data = await readJson(DATA_PATH);
  const idx = data.findIndex((d) => d.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  const body = req.body;
  const updated = {
    ...data[idx],
    nomor_kk: body.nomor_kk ?? data[idx].nomor_kk,
    kepala_keluarga: body.kepala_keluarga ?? data[idx].kepala_keluarga,
    alamat: body.alamat ?? data[idx].alamat,
    rt: body.rt ?? data[idx].rt,
    rw: body.rw ?? data[idx].rw,
    anggota: Array.isArray(body.anggota) ? body.anggota : data[idx].anggota,
  };
  data[idx] = updated;
  await writeJson(DATA_PATH, data);
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  const data = await readJson(DATA_PATH);
  const idx = data.findIndex((d) => d.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  const removed = data.splice(idx, 1);
  await writeJson(DATA_PATH, data);
  res.json({ deleted: removed[0] });
});

export default router;

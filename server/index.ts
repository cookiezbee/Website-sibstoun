import cors from "cors";
import express, { type Request, type Response } from "express";
import { PrismaClient } from "@prisma/client";

type ContactRequestBody = {
  name: string;
  phone: string;
};

const app = express();

const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.post(
  "/api/contact",
  async (
    req: Request<Record<string, never>, unknown, ContactRequestBody>,
    res: Response,
  ) => {
    try {
      const { name, phone } = req.body;

      if (typeof name !== "string" || typeof phone !== "string") {
        return res.status(400).json({ ok: false, error: "Invalid body" });
      }

      const saved = await prisma.contactRequest.create({
        data: {
          name,
          phone,
        },
      });

      return res.json({ ok: true, id: saved.id });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Error Backend:", error);
      return res.status(500).json({
        ok: false,
        error: "Internal Server Error",
        details: String(error),
      });
    }
  },
);

const port = 3000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${port}`);
});


import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { prisma } from "../prisma";
import { auth } from "../auth";

const strainRecommendationsRouter = new Hono<{
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
}>();

strainRecommendationsRouter.post(
  "/",
  zValidator(
    "json",
    z.object({
      strainName: z.string().min(1).max(100),
      strainType: z.enum(["indica", "sativa", "hybrid"]).optional(),
      thcRange: z.string().optional(),
      cbdRange: z.string().optional(),
      effects: z.string().optional(),
      description: z.string().max(500).optional(),
    })
  ),
  async (c) => {
    const user = c.get("user");
    const body = c.req.valid("json");

    const rec = await prisma.strainRecommendation.create({
      data: {
        userId: user?.id ?? null,
        strainName: body.strainName,
        strainType: body.strainType,
        thcRange: body.thcRange,
        cbdRange: body.cbdRange,
        effects: body.effects,
        description: body.description,
      },
    });
    return c.json({ data: rec }, 201);
  }
);

export { strainRecommendationsRouter };

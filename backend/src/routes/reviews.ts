import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { prisma } from "../prisma";
import { auth } from "../auth";

const reviewsRouter = new Hono<{
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
}>();

// Get reviews for a strain
reviewsRouter.get("/strain/:strainId", async (c) => {
  const strainId = c.req.param("strainId");
  const reviews = await prisma.review.findMany({
    where: { strainId },
    include: { user: { select: { id: true, name: true, image: true, handle: true } } },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return c.json({ data: reviews });
});

// Get reviews by a user
reviewsRouter.get("/user/:userId", async (c) => {
  const userId = c.req.param("userId");
  const reviews = await prisma.review.findMany({
    where: { userId },
    include: { user: { select: { id: true, name: true, image: true, handle: true } } },
    orderBy: { createdAt: "desc" },
  });
  return c.json({ data: reviews });
});

// Get feed reviews (from followed users + own)
reviewsRouter.get("/feed", async (c) => {
  const user = c.get("user");
  if (!user) {
    // Public feed - all recent reviews
    const reviews = await prisma.review.findMany({
      include: { user: { select: { id: true, name: true, image: true, handle: true } } },
      orderBy: { createdAt: "desc" },
      take: 30,
    });
    return c.json({ data: reviews });
  }
  // Followed users' reviews + own
  const following = await prisma.follow.findMany({ where: { followerId: user.id }, select: { followingId: true } });
  const followingIds = [user.id, ...following.map((f) => f.followingId)];
  const reviews = await prisma.review.findMany({
    where: { userId: { in: followingIds } },
    include: { user: { select: { id: true, name: true, image: true, handle: true } } },
    orderBy: { createdAt: "desc" },
    take: 30,
  });
  return c.json({ data: reviews });
});

// Create a review (requires auth)
reviewsRouter.post(
  "/",
  zValidator(
    "json",
    z.object({
      strainId: z.string(),
      strainName: z.string(),
      rating: z.number().min(0.5).max(5),
      text: z.string().max(1000),
    })
  ),
  async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: { message: "Unauthorized — sign in to review" } }, 401);
    const body = c.req.valid("json");

    const review = await prisma.review.create({
      data: { ...body, userId: user.id },
      include: { user: { select: { id: true, name: true, image: true, handle: true } } },
    });
    return c.json({ data: review }, 201);
  }
);

// Delete a review (own only)
reviewsRouter.delete("/:id", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);
  const id = c.req.param("id");

  const review = await prisma.review.findUnique({ where: { id } });
  if (!review || review.userId !== user.id) return c.json({ error: { message: "Not found" } }, 404);

  await prisma.review.delete({ where: { id } });
  return c.body(null, 204);
});

export { reviewsRouter };

import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { prisma } from "../prisma";
import { auth } from "../auth";

const followsRouter = new Hono<{
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
}>();

// Follow a user
followsRouter.post(
  "/",
  zValidator("json", z.object({ followingId: z.string() })),
  async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);
    const { followingId } = c.req.valid("json");
    if (followingId === user.id) return c.json({ error: { message: "Cannot follow yourself" } }, 400);

    const follow = await prisma.follow.upsert({
      where: { followerId_followingId: { followerId: user.id, followingId } },
      create: { followerId: user.id, followingId },
      update: {},
    });
    return c.json({ data: follow });
  }
);

// Unfollow a user
followsRouter.delete("/:userId", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);
  const followingId = c.req.param("userId");

  await prisma.follow.deleteMany({
    where: { followerId: user.id, followingId },
  });
  return c.body(null, 204);
});

// Check if current user follows a given user
followsRouter.get("/check/:userId", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ data: { following: false } });
  const followingId = c.req.param("userId");

  const follow = await prisma.follow.findUnique({
    where: { followerId_followingId: { followerId: user.id, followingId } },
  });
  return c.json({ data: { following: !!follow } });
});

// Get follower/following counts for a user
followsRouter.get("/counts/:userId", async (c) => {
  const userId = c.req.param("userId");
  const [followers, following] = await Promise.all([
    prisma.follow.count({ where: { followingId: userId } }),
    prisma.follow.count({ where: { followerId: userId } }),
  ]);
  return c.json({ data: { followers, following } });
});

// Get users the current user is following
followsRouter.get("/following", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ data: [] });
  const follows = await prisma.follow.findMany({
    where: { followerId: user.id },
    include: { following: { select: { id: true, name: true, image: true, handle: true, bio: true } } },
    orderBy: { createdAt: "desc" },
  });
  return c.json({ data: follows.map((f) => f.following) });
});

// Get users following the current user
followsRouter.get("/followers", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ data: [] });
  const follows = await prisma.follow.findMany({
    where: { followingId: user.id },
    include: { follower: { select: { id: true, name: true, image: true, handle: true, bio: true } } },
    orderBy: { createdAt: "desc" },
  });
  return c.json({ data: follows.map((f) => f.follower) });
});

// Get all users (for discovery)
followsRouter.get("/users", async (c) => {
  const user = c.get("user");
  const users = await prisma.user.findMany({
    where: user ? { id: { not: user.id } } : {},
    select: { id: true, name: true, image: true, handle: true, bio: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return c.json({ data: users });
});

export { followsRouter };

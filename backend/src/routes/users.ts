import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { prisma } from "../prisma";
import { auth } from "../auth";

const usersRouter = new Hono<{
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
}>();

// Get current user's full profile (including private fields)
usersRouter.get("/me", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

  const fullUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      bio: true,
      handle: true,
      firstName: true,
      lastName: true,
      phoneNumber: true,
      createdAt: true,
    },
  });
  return c.json({ data: fullUser });
});

// Update current user's profile
usersRouter.put(
  "/me",
  zValidator(
    "json",
    z.object({
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      bio: z.string().max(300).optional(),
      handle: z
        .string()
        .min(2)
        .max(30)
        .regex(/^[a-zA-Z0-9_]+$/)
        .optional(),
      image: z.string().url().optional().nullable(),
      phoneNumber: z.string().optional().nullable(),
      email: z.string().email().optional(),
    })
  ),
  async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

    const body = c.req.valid("json");

    const updateData: Record<string, unknown> = {};
    if (body.firstName !== undefined) updateData.firstName = body.firstName;
    if (body.lastName !== undefined) updateData.lastName = body.lastName;
    if (body.bio !== undefined) updateData.bio = body.bio;
    if (body.handle !== undefined) updateData.handle = body.handle;
    if (body.image !== undefined) updateData.image = body.image;
    if (body.phoneNumber !== undefined) updateData.phoneNumber = body.phoneNumber;
    if (body.email !== undefined) updateData.email = body.email;

    // Update name if firstName or lastName changed
    if (body.firstName !== undefined || body.lastName !== undefined) {
      const currentUser = await prisma.user.findUnique({
        where: { id: user.id },
        select: { firstName: true, lastName: true, name: true },
      });
      const newFirst = body.firstName ?? currentUser?.firstName ?? "";
      const newLast = body.lastName ?? currentUser?.lastName ?? "";
      updateData.name = `${newFirst} ${newLast}`.trim() || currentUser?.name || "";
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        bio: true,
        handle: true,
        firstName: true,
        lastName: true,
        phoneNumber: true,
      },
    });
    return c.json({ data: updated });
  }
);

// Get a specific user's PUBLIC profile (no private fields)
usersRouter.get("/:userId", async (c) => {
  const userId = c.req.param("userId");
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      image: true,
      bio: true,
      handle: true,
      firstName: true,
      lastName: true,
    },
  });
  if (!user) return c.json({ error: { message: "Not found" } }, 404);
  return c.json({ data: user });
});

// Get who a user is following
usersRouter.get("/:userId/following", async (c) => {
  const userId = c.req.param("userId");
  const follows = await prisma.follow.findMany({
    where: { followerId: userId },
    include: {
      following: {
        select: { id: true, name: true, image: true, handle: true, bio: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
  return c.json({ data: follows.map((f) => f.following) });
});

// Get a user's followers
usersRouter.get("/:userId/followers", async (c) => {
  const userId = c.req.param("userId");
  const follows = await prisma.follow.findMany({
    where: { followingId: userId },
    include: {
      follower: {
        select: { id: true, name: true, image: true, handle: true, bio: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
  return c.json({ data: follows.map((f) => f.follower) });
});

export { usersRouter };

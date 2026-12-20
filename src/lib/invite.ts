import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/settings";
import { isBundledPhoto } from "@/lib/media-paths";

export async function getInvitationPayload(slug: string) {
  const guest = await prisma.guest.findUnique({
    where: { slug },
    include: { rsvp: true },
  });

  if (!guest) {
    return null;
  }

  const [settings, activeMusic, wishes, gallery] = await Promise.all([
    getSettings(),
    prisma.music.findFirst({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.wish.findMany({
      orderBy: { createdAt: "desc" },
      take: 40,
    }),
    prisma.galleryImage.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    }),
  ]);

  return {
    guest: {
      id: guest.id,
      name: guest.name,
      slug: guest.slug,
      rsvp: guest.rsvp
        ? {
            attending: guest.rsvp.attending,
            guestCount: guest.rsvp.guestCount,
            message: guest.rsvp.message,
          }
        : null,
    },
    settings,
    music: activeMusic
      ? { title: activeMusic.title, url: `/api/media/music/${activeMusic.filename}` }
      : null,
    wishes: wishes.map((wish) => ({
      id: wish.id,
      name: wish.name,
      message: wish.message,
      createdAt: wish.createdAt.toISOString(),
    })),
    gallery: gallery.map((image) => ({
      id: image.id,
      url: isBundledPhoto(image.filename)
        ? `/images/${image.filename}`
        : `/gallery/${image.filename}`,
      caption: image.caption,
    })),
  };
}

export type InvitationPayload = NonNullable<
  Awaited<ReturnType<typeof getInvitationPayload>>
>;

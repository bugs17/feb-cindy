"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Clock, MapPin, Navigation } from "lucide-react";
import type { InvitationPayload } from "@/lib/invite";
import { OpeningCover } from "@/components/invitation/OpeningCover";
import { Petals } from "@/components/invitation/Petals";
import { MusicPlayer } from "@/components/invitation/MusicPlayer";
import {
  CornerFlourish,
  DividerOrnament,
  Monogram,
  SectionDecor,
  Sparkle,
  TextFlourish,
  TitleFlourish,
} from "@/components/invitation/Ornaments";
import { PhotoFrame } from "@/components/invitation/PhotoFrame";
import { Countdown } from "@/components/invitation/Countdown";
import { RsvpForm } from "@/components/invitation/RsvpForm";
import { WishBoard } from "@/components/invitation/WishBoard";
import { GiftCard } from "@/components/invitation/GiftCard";
import { HostsSection } from "@/components/invitation/HostsSection";
import {
  MotionCard,
  RevealName,
  easeOut,
  fadeUp,
  staggerParent,
  viewportOnce,
} from "@/components/invitation/motion";

const PHOTOS = {
  adat: "/images/cindy-febrian-adat.jpg",
  grotto: "/images/cindy-febrian-grotto.jpg",
  polaroid: "/images/cindy-febrian.jpg",
};

function Section({
  children,
  className = "",
  tone = "cream",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "cream" | "maroon";
}) {
  return (
    <motion.section
      className={`invite-section ${className}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      <SectionDecor tone={tone} />
      <div className="relative z-[1]">{children}</div>
    </motion.section>
  );
}

export function InvitationView({ payload }: { payload: InvitationPayload }) {
  const [opened, setOpened] = useState(false);
  const { guest, settings, music, wishes, gallery } = payload;
  const monogram = `${settings.brideName[0] ?? "F"}${settings.groomName[0] ?? "R"}`;
  const dateLabel = settings.akadDate;

  return (
    <div className="invite-shell">
      <div className="invite-frame paper-grain">
        <CornerFlourish className="pointer-events-none absolute top-3 left-3 z-10 h-16 w-16 opacity-70 ornament-float" />
        <CornerFlourish className="pointer-events-none absolute top-3 right-3 z-10 h-16 w-16 rotate-90 opacity-70 ornament-float" />
        <CornerFlourish className="pointer-events-none absolute bottom-3 left-3 z-10 h-16 w-16 -rotate-90 opacity-70 ornament-float" />
        <CornerFlourish className="pointer-events-none absolute right-3 bottom-3 z-10 h-16 w-16 rotate-180 opacity-70 ornament-float" />

        {opened ? <Petals /> : null}

        <AnimatePresence>
          {!opened ? (
            <motion.div
              key="cover"
              className="absolute inset-0 z-50"
              exit={{
                opacity: 0,
                y: -90,
                scale: 1.08,
                rotate: -4,
                filter: "blur(14px)",
              }}
              transition={{ duration: 0.95, ease: easeOut }}
            >
              <OpeningCover
                guestName={guest.name}
                brideName={settings.brideName}
                groomName={settings.groomName}
                dateLabel={dateLabel}
                onOpen={() => setOpened(true)}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {opened ? (
            <motion.div
              key="flash"
              className="pointer-events-none absolute inset-0 z-40 bg-[radial-gradient(circle,rgba(196,165,116,0.45),transparent_60%)]"
              initial={{ opacity: 0.85 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 1.25, ease: easeOut }}
            />
          ) : null}
        </AnimatePresence>

        <div className={opened ? "relative" : "hidden"}>
          <motion.section
            className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-8 text-center"
            variants={staggerParent}
            initial="hidden"
            animate="show"
          >
            <SectionDecor />
            <motion.p
              className="relative z-[1] font-cinzel text-[11px] tracking-[0.4em] text-maroon/60 uppercase"
              variants={fadeUp}
            >
              <TextFlourish>We Are Getting Married</TextFlourish>
            </motion.p>
            <motion.div variants={fadeUp}>
              <Monogram letters={monogram} />
            </motion.div>
            <motion.h2
              className="relative z-[1] font-script mt-5 text-6xl leading-none text-maroon"
              variants={fadeUp}
            >
              <span className="inline-flex items-center gap-2">
                <Sparkle className="h-4 w-4" delay={0.2} />
                <RevealName text={settings.brideName} delay={0.15} />
                <Sparkle className="h-4 w-4" delay={0.7} />
              </span>
              <motion.span
                className="mx-2 block text-3xl text-gold"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.45, type: "spring", stiffness: 180, damping: 12 }}
              >
                &
              </motion.span>
              <span className="inline-flex items-center gap-2">
                <Sparkle className="h-4 w-4" delay={1} />
                <RevealName text={settings.groomName} delay={0.5} />
                <Sparkle className="h-4 w-4" delay={1.4} />
              </span>
            </motion.h2>
            <motion.div variants={fadeUp}>
              <DividerOrnament />
            </motion.div>
            <motion.p
              className="font-display text-lg tracking-wide text-maroon/70"
              variants={fadeUp}
            >
              {settings.akadDate}
            </motion.p>
            <motion.p
              className="mt-6 max-w-[300px] text-sm leading-6 text-maroon/60"
              variants={fadeUp}
            >
              {settings.openingMessage}
            </motion.p>
            <motion.div variants={fadeUp} className="w-full">
              <PhotoFrame
                src={PHOTOS.adat}
                alt={`${settings.brideName} dan ${settings.groomName} dalam busana adat`}
                variant="ornate"
                eager
                className="mt-8 w-[78%] max-w-[260px]"
                imageClassName="aspect-[4/5] object-[center_12%]"
              />
            </motion.div>
          </motion.section>

          <Section className="pt-8">
            <TitleFlourish eyebrow={settings.quoteSource} />
            <motion.p
              className="font-display mt-4 text-center text-[1.35rem] leading-8 text-maroon"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.8, ease: easeOut }}
            >
              “{settings.quote}”
            </motion.p>
            <PhotoFrame
              src={PHOTOS.grotto}
              alt="Cindy dan Febrian di gua Maria"
              caption="Dalam berkat-Nya kami bertumbuh"
              variant="arch"
              className="mx-auto mt-8 w-[86%] max-w-[300px]"
            />
          </Section>

          <Section>
            <TitleFlourish eyebrow="The Bride & Groom">Mempelai</TitleFlourish>
            <div className="space-y-8">
              <MotionCard className="frame-border rounded-[2rem] bg-white/60 px-6 py-8 text-center">
                <p className="font-script text-5xl text-maroon">
                  <TextFlourish>{settings.brideName}</TextFlourish>
                </p>
                <p className="font-display mt-2 text-lg text-maroon-deep">
                  {settings.brideFullName}
                </p>
                <p className="mt-3 text-sm leading-6 text-maroon/60">
                  {settings.brideParents}
                </p>
              </MotionCard>
              <div className="flex justify-center">
                <PhotoFrame
                  src={PHOTOS.polaroid}
                  alt={`${settings.brideName} & ${settings.groomName}`}
                  caption="19.12.26"
                  variant="polaroid"
                  className="w-[58%] max-w-[200px]"
                  imageClassName="object-[center_18%]"
                />
              </div>
              <MotionCard className="frame-border rounded-[2rem] bg-white/60 px-6 py-8 text-center" delay={0.08}>
                <p className="font-script text-5xl text-maroon">
                  <TextFlourish>{settings.groomName}</TextFlourish>
                </p>
                <p className="font-display mt-2 text-lg text-maroon-deep">
                  {settings.groomFullName}
                </p>
                <p className="mt-3 text-sm leading-6 text-maroon/60">
                  {settings.groomParents}
                </p>
              </MotionCard>
            </div>
          </Section>

          <Section className="bg-maroon text-ivory" tone="maroon">
            <TitleFlourish eyebrow="Counting Down" light>
              Menuju Hari Bahagia
            </TitleFlourish>
            <Countdown target={settings.weddingDate} />
          </Section>

          <Section>
            <TitleFlourish eyebrow="Our Story">Kisah Kami</TitleFlourish>
            <div className="relative space-y-8 pl-4">
              <motion.div
                className="absolute top-2 bottom-2 left-[7px] origin-top w-px bg-gold/60"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 1.2, ease: easeOut }}
              />
              {settings.story.map((beat, index) => (
                <motion.div
                  key={beat.title}
                  className="relative pl-6"
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOnce}
                  transition={{ delay: index * 0.16, duration: 0.7, ease: easeOut }}
                >
                  <motion.span
                    className="absolute top-1.5 left-0 h-3.5 w-3.5 rounded-full border-2 border-gold bg-maroon"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={viewportOnce}
                    transition={{ delay: index * 0.16 + 0.15, type: "spring", stiffness: 220, damping: 12 }}
                  />
                  <p className="font-display text-xl text-maroon">{beat.title}</p>
                  <p className="mt-1 text-sm leading-6 text-maroon/65">{beat.text}</p>
                </motion.div>
              ))}
            </div>
          </Section>

          <Section>
            <TitleFlourish eyebrow="Wedding Event">Rangkaian Acara</TitleFlourish>
            <div className="space-y-5">
              {[
                {
                  title: settings.ceremonyTitle,
                  date: settings.akadDate,
                  time: settings.akadTime,
                  venue: settings.akadVenue,
                  address: settings.akadAddress,
                },
                {
                  title: "Resepsi",
                  date: settings.resepsiDate,
                  time: settings.resepsiTime,
                  venue: settings.resepsiVenue,
                  address: settings.resepsiAddress,
                },
              ].map((event, index) => (
                <MotionCard
                  key={event.title}
                  className="frame-border rounded-[1.6rem] bg-white/75 px-6 py-7 text-center"
                  delay={index * 0.08}
                >
                  <p className="font-script text-4xl text-maroon">
                    <TextFlourish>{event.title}</TextFlourish>
                  </p>
                  <DividerOrnament />
                  <p className="mt-2 inline-flex items-center gap-2 text-sm text-maroon/75">
                    <Calendar className="h-4 w-4" /> {event.date}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-2 text-sm text-maroon/75">
                    <Clock className="h-4 w-4" /> {event.time}
                  </p>
                  <p className="font-display mt-4 text-lg text-maroon-deep">
                    {event.venue}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-maroon/60">{event.address}</p>
                </MotionCard>
              ))}
            </div>
            <motion.a
              href={settings.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-maroon py-3 text-sm tracking-wide text-ivory"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Navigation className="h-4 w-4" />
              Buka Peta
            </motion.a>
            {settings.mapsEmbedUrl ? (
              <motion.div
                className="mt-4 overflow-hidden rounded-2xl border border-maroon/10"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
              >
                <iframe
                  title="Lokasi acara"
                  src={settings.mapsEmbedUrl}
                  className="h-52 w-full"
                  loading="lazy"
                />
              </motion.div>
            ) : (
              <p className="mt-3 flex items-center justify-center gap-2 text-xs text-maroon/50">
                <MapPin className="h-3.5 w-3.5" /> Lokasi dapat dibuka melalui Google Maps
              </p>
            )}
          </Section>

          <Section>
            <HostsSection
              bride={settings.hostsBride}
              groom={settings.hostsGroom}
            />
          </Section>

          <Section>
            <TitleFlourish eyebrow="Gallery">Momen Kami</TitleFlourish>
            <div className="space-y-6">
              <PhotoFrame
                src={PHOTOS.adat}
                alt="Busana adat"
                caption="Janji suci"
                variant="ornate"
                className="mx-auto w-[88%]"
                imageClassName="aspect-[4/5] object-[center_12%]"
              />
              <div className="grid grid-cols-2 items-start gap-4">
                <PhotoFrame
                  src={PHOTOS.grotto}
                  alt="Gua Maria"
                  caption="Doa"
                  variant="arch"
                  className="mt-4"
                />
                <PhotoFrame
                  src={PHOTOS.polaroid}
                  alt="Polaroid"
                  caption="Cinta"
                  variant="polaroid"
                  className="mt-10"
                  imageClassName="object-[center_18%]"
                />
              </div>
            </div>
            {gallery.filter(
              (image) =>
                !["cindy-febrian.jpg", "cindy-febrian-adat.jpg", "cindy-febrian-grotto.jpg"].includes(
                  image.url.replace("/gallery/", ""),
                ),
            ).length > 0 ? (
              <div className="mt-6 grid grid-cols-2 gap-3">
                {gallery
                  .filter(
                    (image) =>
                      !["cindy-febrian.jpg", "cindy-febrian-adat.jpg", "cindy-febrian-grotto.jpg"].includes(
                        image.url.replace("/gallery/", ""),
                      ),
                  )
                  .map((image, index) => (
                    <motion.figure
                      key={image.id}
                      className="photo-shine overflow-hidden rounded-2xl border border-gold/40 bg-white aspect-square"
                      initial={{ opacity: 0, scale: 0.88, y: 18 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{ delay: index * 0.08, duration: 0.7, ease: easeOut }}
                      whileHover={{ scale: 1.04, y: -4 }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image.url}
                        alt={image.caption || "Galeri"}
                        className="h-full w-full object-cover"
                      />
                    </motion.figure>
                  ))}
              </div>
            ) : null}
          </Section>

          <Section>
            <TitleFlourish eyebrow="RSVP">Konfirmasi Kehadiran</TitleFlourish>
            <RsvpForm
              slug={guest.slug}
              guestName={guest.name}
              initial={guest.rsvp}
            />
          </Section>

          <Section>
            <TitleFlourish eyebrow="Wedding Wish">Ucapan & Doa</TitleFlourish>
            <WishBoard
              slug={guest.slug}
              guestName={guest.name}
              initialWishes={wishes}
            />
          </Section>

          <Section>
            <TitleFlourish eyebrow="Wedding Gift">Tanda Kasih</TitleFlourish>
            <p className="mx-auto max-w-[280px] text-center text-sm leading-6 text-maroon/65">
              Doa restu Anda adalah hadiah terindah. Jika berkenan memberikan tanda kasih,
              dapat melalui:
            </p>
            <GiftCard
              bankName={settings.bankName}
              bankAccount={settings.bankAccount}
              bankHolder={settings.bankHolder}
            />
          </Section>

          <Section className="pb-24 text-center">
            <TitleFlourish>Terima Kasih</TitleFlourish>
            <p className="font-display text-xl leading-8 text-maroon">
              {settings.closingMessage}
            </p>
            <p className="font-script mt-8 text-5xl text-maroon">
              <TextFlourish>
                {settings.brideName} & {settings.groomName}
              </TextFlourish>
            </p>
          </Section>
        </div>

        <MusicPlayer src={music?.url ?? null} title={music?.title} playing={opened} />
      </div>
    </div>
  );
}

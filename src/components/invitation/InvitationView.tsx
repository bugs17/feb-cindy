"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronDown, Clock, MapPin, Navigation } from "lucide-react";
import type { InvitationPayload } from "@/lib/invite";
import { OpeningCover } from "@/components/invitation/OpeningCover";
import { OpeningLeaves } from "@/components/invitation/OpeningLeaves";
import { Petals } from "@/components/invitation/Petals";
import { MusicPlayer } from "@/components/invitation/MusicPlayer";
import { SnapSlide } from "@/components/invitation/SnapSlide";
import {
  DividerOrnament,
  Monogram,
  Sparkle,
  TextFlourish,
  TitleFlourish,
} from "@/components/invitation/Ornaments";
import { Countdown } from "@/components/invitation/Countdown";
import { RsvpForm } from "@/components/invitation/RsvpForm";
import { WishBoard } from "@/components/invitation/WishBoard";
import { GiftCard } from "@/components/invitation/GiftCard";
import {
  MotionCard,
  RevealName,
  easeOut,
  fadeUp,
  staggerParent,
} from "@/components/invitation/motion";

const PHOTOS = {
  cover: "/images/extra-cover.jpg",
  couple: "/images/extra-front.jpg?v=3",
  bride: "/images/extra-bride.jpg",
  groom: "/images/extra-groom.jpg",
  hands: "/images/extra-hands.jpg",
  rings: "/images/extra-rings.jpg",
};

export function InvitationView({ payload }: { payload: InvitationPayload }) {
  const [opened, setOpened] = useState(false);
  const { guest, settings, music, wishes } = payload;
  const monogram = `${settings.brideName[0] ?? "C"}${settings.groomName[0] ?? "F"}`;
  const dateLabel = settings.akadDate;

  return (
    <div className="invite-shell">
      <div className="invite-frame">
        {opened ? <Petals /> : null}
        <OpeningLeaves active={opened} />

        <AnimatePresence>
          {!opened ? (
            <motion.div
              key="cover"
              className="absolute inset-0 z-50"
              exit={{ opacity: 0, y: -18, scale: 0.985 }}
              transition={{ duration: 1.35, ease: easeOut }}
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

        <div className={opened ? "invite-snap" : "hidden"}>
          <section className="snap-slide">
            <div className="slide-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="slide-photo"
                src={PHOTOS.couple}
                alt=""
                style={{ objectPosition: "center 18%" }}
              />
              <div className="slide-overlay cover-overlay" />
            </div>
            <motion.div
              className="slide-body text-center"
              variants={staggerParent}
              initial="hidden"
              animate="show"
            >
              <motion.p
                className="photo-copy font-cinzel text-[11px] tracking-[0.4em] uppercase"
                variants={fadeUp}
              >
                <TextFlourish>We Are Getting Married</TextFlourish>
              </motion.p>
              <motion.div variants={fadeUp}>
                <Monogram letters={monogram} />
              </motion.div>
              <motion.h2
                className="photo-title font-script mt-5 text-6xl leading-none"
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
              <motion.p className="photo-copy font-display text-lg tracking-wide" variants={fadeUp}>
                {settings.akadDate}
              </motion.p>
              <motion.p
                className="photo-copy mt-6 max-w-[300px] text-sm leading-6"
                variants={fadeUp}
              >
                {settings.openingMessage}
              </motion.p>
              <ChevronDown className="scroll-hint mt-10 h-6 w-6 text-maroon" />
            </motion.div>
          </section>

          <SnapSlide bg={PHOTOS.cover} position="center 22%">
            <TitleFlourish eyebrow={settings.quoteSource} />
            <p className="photo-copy font-display max-w-[320px] text-center text-[1.35rem] leading-8">
              “{settings.quote}”
            </p>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.bride} overlay="none" position="center 12%">
            <TitleFlourish eyebrow="The Bride">
              Mempelai Wanita
            </TitleFlourish>
            <div className="glass-panel px-6 py-8 text-center">
              <p className="font-script text-5xl text-maroon">
                <TextFlourish>{settings.brideName}</TextFlourish>
              </p>
              <p className="font-display mt-2 text-lg text-maroon-deep">{settings.brideFullName}</p>
              <p className="mt-3 text-sm leading-6 text-maroon/60">{settings.brideParents}</p>
            </div>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.groom} overlay="none" position="center 12%">
            <TitleFlourish eyebrow="The Groom">
              Mempelai Pria
            </TitleFlourish>
            <div className="glass-panel px-6 py-8 text-center">
              <p className="font-script text-5xl text-maroon">
                <TextFlourish>{settings.groomName}</TextFlourish>
              </p>
              <p className="font-display mt-2 text-lg text-maroon-deep">{settings.groomFullName}</p>
              <p className="mt-3 text-sm leading-6 text-maroon/60">{settings.groomParents}</p>
            </div>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.rings} position="center 42%">
            <TitleFlourish eyebrow="Counting Down">
              Menuju Hari Bahagia
            </TitleFlourish>
            <Countdown target={settings.weddingDate} />
            <p className="photo-copy font-cinzel mt-6 text-[11px] tracking-[0.28em] uppercase">
              We can&apos;t wait to celebrate with you
            </p>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.hands} position="center 18%">
            <TitleFlourish eyebrow="Our Story">
              Kisah Kami
            </TitleFlourish>
            <div className="relative w-full space-y-8 pl-4">
              <div className="absolute top-2 bottom-2 left-[7px] w-px bg-gold/70" />
              {settings.story.map((beat, index) => (
                <motion.div
                  key={beat.title}
                  className="relative pl-6"
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.16, duration: 0.7, ease: easeOut }}
                >
                  <span className="absolute top-1.5 left-0 h-3.5 w-3.5 rounded-full border-2 border-gold bg-maroon" />
                  <p className="photo-title font-display text-xl">{beat.title}</p>
                  <p className="photo-copy mt-1 text-sm leading-6">{beat.text}</p>
                </motion.div>
              ))}
            </div>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.cover} tall position="center 22%">
            <TitleFlourish eyebrow="Wedding Event">
              Rangkaian Acara
            </TitleFlourish>
            <div className="w-full space-y-5">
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
                <MotionCard key={event.title} className="glass-panel px-6 py-7 text-center" delay={index * 0.08}>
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
                  <p className="font-display mt-4 text-lg text-maroon-deep">{event.venue}</p>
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
              <div className="mt-4 w-full overflow-hidden rounded-2xl border border-white/20">
                <iframe
                  title="Lokasi acara"
                  src={settings.mapsEmbedUrl}
                  className="h-52 w-full"
                  loading="lazy"
                />
              </div>
            ) : (
              <p className="photo-copy mt-3 flex items-center justify-center gap-2 text-xs">
                <MapPin className="h-3.5 w-3.5" /> Lokasi dapat dibuka melalui Google Maps
              </p>
            )}
          </SnapSlide>

          <SnapSlide bg={PHOTOS.couple} tall position="center 18%">
            <TitleFlourish eyebrow="RSVP">
              Konfirmasi Kehadiran
            </TitleFlourish>
            <div className="w-full">
              <RsvpForm slug={guest.slug} guestName={guest.name} initial={guest.rsvp} />
            </div>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.hands} tall position="center 18%">
            <TitleFlourish eyebrow="Wedding Wish">
              Ucapan & Doa
            </TitleFlourish>
            <div className="w-full">
              <WishBoard
                slug={guest.slug}
                guestName={guest.name}
                initialWishes={wishes}
              />
            </div>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.rings} position="center 42%">
            <TitleFlourish eyebrow="Wedding Gift">
              Tanda Kasih
            </TitleFlourish>
            <p className="photo-copy mx-auto max-w-[280px] text-center text-sm leading-6">
              Doa restu Anda adalah hadiah terindah. Jika berkenan memberikan tanda kasih,
              dapat melalui:
            </p>
            <GiftCard
              bankName={settings.bankName}
              bankAccount={settings.bankAccount}
              bankHolder={settings.bankHolder}
            />
          </SnapSlide>

          <SnapSlide bg={PHOTOS.cover} position="center 22%">
            <TitleFlourish>Terima Kasih</TitleFlourish>
            <p className="photo-copy font-display max-w-[320px] text-center text-xl leading-8">
              {settings.closingMessage}
            </p>
            <p className="photo-title font-script mt-8 text-5xl">
              <TextFlourish>
                {settings.brideName} & {settings.groomName}
              </TextFlourish>
            </p>
          </SnapSlide>
        </div>

        <MusicPlayer src={music?.url ?? null} title={music?.title} playing={opened} />
      </div>
    </div>
  );
}

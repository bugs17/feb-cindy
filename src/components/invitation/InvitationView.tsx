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
import { HostsSection } from "@/components/invitation/HostsSection";
import {
  MotionCard,
  RevealName,
  easeOut,
  fadeUp,
  staggerParent,
} from "@/components/invitation/motion";
import { isBundledPhoto } from "@/lib/bundled-photos";

const PHOTOS = {
  adat: "/images/cindy-febrian-adat.jpg",
  grotto: "/images/cindy-febrian-grotto.jpg",
  polaroid: "/images/cindy-febrian.jpg",
  back: "/images/extra-back.jpg",
  vest: "/images/extra-vest.jpg",
  field: "/images/extra-field.jpg",
};

export function InvitationView({ payload }: { payload: InvitationPayload }) {
  const [opened, setOpened] = useState(false);
  const { guest, settings, music, wishes, gallery } = payload;
  const monogram = `${settings.brideName[0] ?? "C"}${settings.groomName[0] ?? "F"}`;
  const dateLabel = settings.akadDate;
  const extraGallery = gallery.filter(
    (image) => !isBundledPhoto(image.url.split("/").pop() ?? ""),
  );
  const mosaic = [PHOTOS.adat, PHOTOS.grotto, PHOTOS.polaroid, PHOTOS.back, PHOTOS.vest, PHOTOS.field];

  return (
    <div className="invite-shell">
      <div className={`invite-frame ${opened ? "invite-snap" : ""}`}>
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

        <div className={opened ? "relative" : "hidden"}>
          <section className="snap-slide">
            <div className="slide-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="slide-photo"
                src={PHOTOS.adat}
                alt=""
                style={{ objectPosition: "center 12%" }}
              />
              <div className="slide-overlay" />
            </div>
            <motion.div
              className="slide-body text-center"
              variants={staggerParent}
              initial="hidden"
              animate="show"
            >
              <motion.p
                className="font-cinzel text-[11px] tracking-[0.4em] text-gold-soft uppercase"
                variants={fadeUp}
              >
                <TextFlourish>We Are Getting Married</TextFlourish>
              </motion.p>
              <motion.div variants={fadeUp}>
                <Monogram letters={monogram} />
              </motion.div>
              <motion.h2
                className="font-script mt-5 text-6xl leading-none text-ivory"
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
              <motion.p className="font-display text-lg tracking-wide text-gold-soft" variants={fadeUp}>
                {settings.akadDate}
              </motion.p>
              <motion.p
                className="mt-6 max-w-[300px] text-sm leading-6 text-ivory/80"
                variants={fadeUp}
              >
                {settings.openingMessage}
              </motion.p>
              <ChevronDown className="scroll-hint mt-10 h-6 w-6 text-gold-soft" />
            </motion.div>
          </section>

          <SnapSlide bg={PHOTOS.grotto} overlay="soft" position="center 30%">
            <TitleFlourish eyebrow={settings.quoteSource} light />
            <p className="font-display max-w-[320px] text-center text-[1.35rem] leading-8 text-ivory">
              “{settings.quote}”
            </p>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.polaroid} position="center 18%">
            <TitleFlourish eyebrow="The Bride" light>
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

          <SnapSlide bg={PHOTOS.vest} position="center 40%">
            <TitleFlourish eyebrow="The Groom" light>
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

          <SnapSlide bg={PHOTOS.back} position="center 18%">
            <TitleFlourish eyebrow="Counting Down" light>
              Menuju Hari Bahagia
            </TitleFlourish>
            <Countdown target={settings.weddingDate} />
            <p className="font-cinzel mt-6 text-[11px] tracking-[0.28em] text-gold-soft uppercase">
              We can&apos;t wait to celebrate with you
            </p>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.field} overlay="soft">
            <TitleFlourish eyebrow="Our Story" light>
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
                  <p className="font-display text-xl text-ivory">{beat.title}</p>
                  <p className="mt-1 text-sm leading-6 text-ivory/75">{beat.text}</p>
                </motion.div>
              ))}
            </div>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.grotto} tall>
            <TitleFlourish eyebrow="Wedding Event" light>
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
              <p className="mt-3 flex items-center justify-center gap-2 text-xs text-ivory/70">
                <MapPin className="h-3.5 w-3.5" /> Lokasi dapat dibuka melalui Google Maps
              </p>
            )}
          </SnapSlide>

          <SnapSlide bg={PHOTOS.adat} tall position="center 12%">
            <HostsSection bride={settings.hostsBride} groom={settings.hostsGroom} />
          </SnapSlide>

          <section className="snap-slide">
            <div className="slide-media">
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-3">
                {mosaic.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt="" className="h-full w-full object-cover" />
                ))}
              </div>
              <div className="slide-overlay slide-overlay-soft" />
            </div>
            <div className="slide-body">
              <TitleFlourish eyebrow="Gallery" light>
                Momen Kami
              </TitleFlourish>
              {extraGallery.length > 0 ? (
                <div className="mt-4 grid w-full grid-cols-2 gap-3">
                  {extraGallery.map((image, index) => (
                    <motion.figure
                      key={image.id}
                      className="overflow-hidden rounded-2xl border border-white/30 bg-white aspect-square"
                      initial={{ opacity: 0, scale: 0.88 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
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
            </div>
          </section>

          <SnapSlide bg={PHOTOS.field} tall>
            <TitleFlourish eyebrow="RSVP" light>
              Konfirmasi Kehadiran
            </TitleFlourish>
            <div className="w-full">
              <RsvpForm slug={guest.slug} guestName={guest.name} initial={guest.rsvp} />
            </div>
          </SnapSlide>

          <SnapSlide bg={PHOTOS.vest} tall position="center 40%">
            <TitleFlourish eyebrow="Wedding Wish" light>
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

          <SnapSlide bg={PHOTOS.grotto}>
            <TitleFlourish eyebrow="Wedding Gift" light>
              Tanda Kasih
            </TitleFlourish>
            <p className="mx-auto max-w-[280px] text-center text-sm leading-6 text-ivory/80">
              Doa restu Anda adalah hadiah terindah. Jika berkenan memberikan tanda kasih,
              dapat melalui:
            </p>
            <GiftCard
              bankName={settings.bankName}
              bankAccount={settings.bankAccount}
              bankHolder={settings.bankHolder}
            />
          </SnapSlide>

          <SnapSlide bg={PHOTOS.back} position="center 18%">
            <TitleFlourish light>Terima Kasih</TitleFlourish>
            <p className="font-display max-w-[320px] text-center text-xl leading-8 text-ivory">
              {settings.closingMessage}
            </p>
            <p className="font-script mt-8 text-5xl text-ivory">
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

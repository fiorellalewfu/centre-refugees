import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const DEFAULT_CHANNEL_ID = "instagram";
const ANIMATION_VIDEO = {
  downloadName: "animation-impact-2025.mp4",
  src: "/visuals/ANIMATION.mp4",
};
const OFFICIAL_DOCUMENT = {
  downloadName: "Content_Pack_Fiorella_Lewfu_Refugee_Centre_v2.pdf",
  src: "/visuals/Content_Pack_Fiorella_Lewfu_Refugee_Centre_v2.pdf",
};

const channels = [
  {
    id: "instagram",
    name: "Instagram Story / Reel",
    shortName: "Instagram",
    format: "9:16 vertical",
    usage:
      "Capter rapidement l’attention en mobile avec une version animée et rythmée.",
    imageRole:
      "Visuel vertical avec le chiffre 500 comme point d’impact principal. Animation progressive : logo, PLUS DE, 500, message clé, équipe.",
    fr: `Depuis le début de 2025, notre équipe de santé et bien-être a distribué plus de 500 paniers de dépannage alimentaire aux familles
nouvellement arrivées.
Derrière chaque panier, il y a un soutien concret, un moment de répit et un pas vers une plus grande stabilité.
Merci à notre équipe, nos bénévoles et nos partenaires qui rendent cette initiative possible.
#LeCentreDeRéfugiés #TheRefugeeCentre #SantéEtBienÊtre #FamillesNouvellementArrivées #Solidarité #Montréal`,
    en: `Since the beginning of 2025, our Health & Wellness team has distributed over 500 emergency food baskets to newly arrived families.
Behind every basket, there is concrete support, a moment of relief, and a step toward greater stability.
Thank you to our team, volunteers, and partners who make this initiative possible.
#TheRefugeeCentre #HealthAndWellness #NewlyArrivedFamilies #CommunitySupport #Solidarity #Montreal`,
    ratioClass: "aspect-[9/16]",
    previewClass: "max-w-[20rem]",
    imageSources: [
      "/visuals/IG.png",
      "/visuals/Instagram.png",
      "/visuals/impact-instagram-story.png",
    ],
    visualLabel: "Story",
  },
  {
    id: "facebook",
    name: "Facebook",
    shortName: "Facebook",
    format: "4:5 portrait ou 1:1 carré",
    usage:
      "Rejoindre une audience communautaire avec un ton chaleureux, accessible et engageant.",
    imageRole:
      "Version plus conviviale avec un panneau de remerciement et une lecture immédiate du message d’impact.",
    fr: `Plus de 500 paniers de dépannage alimentaire ont été distribués depuis le début de 2025 par notre équipe de santé et bien-être.
Cette initiative offre un soutien concret aux familles nouvellement arrivées, en contribuant à répondre à un besoin essentiel tout en
créant un premier lien de confiance avec les ressources du Centre.
Merci à notre équipe, nos bénévoles et nos partenaires pour leur engagement continu.
#LeCentreDeRéfugiés #TheRefugeeCentre #AideAlimentaire #SantéEtBienÊtre #Solidarité #FamillesNouvellementArrivées #Montréal`,
    en: `Over 500 emergency food baskets have been distributed since the beginning of 2025 by our Health & Wellness team.
This initiative provides concrete support to newly arrived families, helping respond to an essential need while creating a first connection
of trust with the Centre’s resources.
Thank you to our team, volunteers, and partners for their continued commitment.
#TheRefugeeCentre #FoodSupport #HealthAndWellness #NewlyArrivedFamilies #CommunityImpact #Solidarity #Montreal`,
    ratioClass: "aspect-[4/5]",
    previewClass: "max-w-[24rem]",
    imageSources: [
      "/visuals/FACEBOOK.png",
      "/visuals/impact-facebook-portrait.png",
    ],
    visualLabel: "Post",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    shortName: "LinkedIn",
    format: "1:1 carré ou horizontal",
    usage:
      "Valoriser l’impact auprès des partenaires, alliés, organismes, bailleurs de fonds et réseau professionnel.",
    imageRole:
      "Version plus sobre et institutionnelle, axée sur la crédibilité, le rôle de l’équipe et la continuité des services.",
    fr: `Depuis le début de l’année 2025, l’équipe de santé et bien-être du Centre de Réfugiés a distribué plus de 500 paniers de dépannage
alimentaire à des familles nouvellement arrivées.
Au-delà du soutien alimentaire, cette initiative contribue à créer un premier point d’ancrage : un lien de confiance, une réponse
concrète à un besoin essentiel et une porte d’entrée vers d’autres ressources d’accompagnement.
Merci à notre équipe, nos bénévoles et nos partenaires qui rendent cet impact possible.
#LeCentreDeRéfugiés #TheRefugeeCentre #ImpactCommunautaire #SantéEtBienÊtre #NouveauxArrivants #Partenariats #Montréal`,
    en: `Since the beginning of 2025, The Refugee Centre’s Health & Wellness team has distributed over 500 emergency food baskets to
newly arrived families.
Beyond food support, this initiative helps create a first point of connection: a relationship of trust, a concrete response to an essential
need, and a pathway toward additional support resources.
Thank you to our team, volunteers, and partners who make this impact possible.
#TheRefugeeCentre #CommunityImpact #HealthAndWellness #Newcomers #Partnerships #FoodSupport #Montreal`,
    ratioClass: "aspect-square",
    previewClass: "max-w-[26rem]",
    imageSources: [
      "/visuals/LINKEDIN.png",
      "/visuals/impact-linkedin-square.png",
    ],
    visualLabel: "Partner",
  },
  {
    id: "tiktok",
    name: "TikTok / Short video",
    shortName: "TikTok",
    format: "9:16 vertical",
    usage:
      "Transformer l’information en capsule courte, dynamique et mobile-first.",
    imageRole:
      "Première image ou cover animée : texte réduit, 500 très visible, apparition progressive des éléments.",
    fr: `Plus de 500 paniers de dépannage alimentaire distribués depuis le début de 2025.
Un soutien concret pour les familles nouvellement arrivées, porté par notre équipe de santé et bien-être.
Chaque geste compte. Chaque panier soutient un parcours vers plus de stabilité.
#LeCentreDeRéfugiés #AideAlimentaire #Solidarité #NouveauxArrivants #Montréal`,
    en: `Over 500 emergency food baskets distributed since the beginning of 2025.
Concrete support for newly arrived families, led by our Health & Wellness team.
Every gesture matters. Every basket supports a journey toward greater stability.
#TheRefugeeCentre #FoodSupport #Solidarity #Newcomers #Montreal`,
    ratioClass: "aspect-[9/16]",
    previewClass: "max-w-[20rem]",
    imageSources: [
      "/visuals/TIKTOK.png",
      "/visuals/impact-tiktok-cover.png",
    ],
    visualLabel: "Cover",
  },
  {
    id: "site-web",
    name: "Site web",
    shortName: "Site web",
    format: "Bannière hero / image d’article",
    usage:
      "Accompagner un article dans la section nouvelles, impact ou santé et bien-être.",
    imageRole:
      "Bannière horizontale éditoriale : moins de texte sur l’image, message d’impact clair, continuité avec les réseaux sociaux.",
    fr: `Depuis le début de 2025, l’équipe de santé et bien-être du Centre de Réfugiés a distribué plus de 500 paniers de dépannage
alimentaire à des familles nouvellement arrivées.
Cette initiative répond à un besoin essentiel tout en favorisant un premier lien de confiance avec les services du Centre. En offrant un
soutien concret, accessible et respectueux, elle contribue à renforcer la stabilité et le bien-être des personnes accompagnées.
Ce travail est rendu possible grâce à l’engagement de notre équipe, de nos bénévoles et de nos partenaires.`,
    en: `Since the beginning of 2025, The Refugee Centre’s Health & Wellness team has distributed over 500 emergency food baskets to
newly arrived families.
This initiative responds to an essential need while helping build a first connection of trust with the Centre’s services. By providing
concrete, accessible, and respectful support, it contributes to greater stability and well-being for the people we accompany.
This work is made possible thanks to the commitment of our team, volunteers, and partners.`,
    ratioClass: "aspect-video",
    previewClass: "max-w-[44rem]",
    imageSources: [
      "/visuals/WEB.png",
      "/visuals/impact-site-web-banner.png",
    ],
    visualLabel: "Hero",
  },
  {
    id: "newsletter",
    name: "Newsletter",
    shortName: "Newsletter",
    format: "Bannière horizontale 2:1",
    usage:
      "Introduire une section d’infolettre dédiée à l’impact et inviter à lire plus d’information.",
    imageRole:
      "Visuel simplifié, focus sur 500 paniers, bouton d’appel à l’action : En savoir plus.",
    fr: `Plus de 500 paniers distribués depuis le début de 2025
Notre équipe de santé et bien-être a distribué plus de 500 paniers de dépannage alimentaire à des familles nouvellement arrivées.
Ce soutien concret contribue à répondre à un besoin essentiel et à accompagner les personnes vers plus de stabilité.
En savoir plus →`,
    en: `Over 500 baskets distributed since the beginning of 2025
Our Health & Wellness team has distributed over 500 emergency food baskets to newly arrived families.
This concrete support helps respond to an essential need and supports people on their path toward greater stability.
Learn more →`,
    ratioClass: "aspect-[2/1]",
    previewClass: "max-w-[42rem]",
    imageSources: [
      "/visuals/NEWSLETTER.png",
      "/visuals/impact-newsletter-banner.png",
    ],
    visualLabel: "Email",
  },
];

const campaignSteps = [
  {
    title: "Publication d’impact",
    text: "Lancement du visuel principal sur les réseaux sociaux avec texte bilingue FR/EN.",
  },
  {
    title: "Carrousel éducatif",
    text: "Décliner la donnée en 3 à 5 slides : besoin, action, impact, équipe, appel à l’engagement.",
  },
  {
    title: "Vidéo courte",
    text: "Créer un Reel/TikTok avec des plans de préparation des paniers, sans visages identifiables.",
  },
  {
    title: "Infolettre et site web",
    text: "Approfondir le message dans une bannière newsletter et un court article d’impact.",
  },
  {
    title: "Appel aux partenaires",
    text: "Inviter partenaires, bénévoles et donateurs à soutenir la continuité de l’initiative.",
  },
];

function validateContentData() {
  const ids = channels.map((channel) => channel.id);
  const uniqueIds = new Set(ids);

  console.assert(channels.length === 6, "Validation: il doit y avoir exactement 6 canaux.");
  console.assert(uniqueIds.size === ids.length, "Validation: tous les canaux doivent avoir un id unique.");
  console.assert(
    channels.every((channel) => channel.fr && channel.en),
    "Validation: chaque canal doit avoir un texte FR et EN."
  );
  console.assert(
    channels.every((channel) => channel.imageSources?.length),
    "Validation: chaque canal doit avoir une image associée."
  );
  console.assert(
    campaignSteps.length === 5,
    "Validation: il doit y avoir exactement 5 étapes de mini-campagne."
  );
  console.assert(
    DEFAULT_CHANNEL_ID === "instagram" &&
      channels.find((channel) => channel.id === DEFAULT_CHANNEL_ID)?.name.startsWith("Instagram"),
    "Validation: le canal par défaut doit être Instagram."
  );
}

validateContentData();

const navItems = [
  { label: "Mandat", href: "#mandat" },
  { label: "Design", href: "#design" },
  { label: "Déclinaisons", href: "#declinaisons" },
  { label: "Animation", href: "#animation" },
  { label: "Document", href: "#document" },
  { label: "Campagne", href: "#campagne" },
];

const designCards = [
  {
    letter: "A",
    title: "500 comme point focal",
    text: "Le chiffre est placé au centre de la hiérarchie visuelle pour être compris en quelques secondes.",
  },
  {
    letter: "B",
    title: "Approche éthique",
    text: "Images documentaires avec mains et paniers, sans visages identifiables, pour protéger la confidentialité.",
  },
  {
    letter: "C",
    title: "Tonalité sensible",
    text: "Un langage non victimisant qui met en valeur la dignité, la stabilité et le soutien communautaire.",
  },
];

const chips = ["Sécurité alimentaire", "Stabilité", "Dignité", "Accès aux ressources"];

function BrandLogo() {
  return (
    <a href="#top" className="group inline-flex items-center gap-3" aria-label="Retour au début">
      <span className="grid h-12 w-12 place-items-center rounded-[18px] bg-[#163445] text-sm font-extrabold text-[#E9C778] [box-shadow:0_12px_30px_rgba(22,52,69,0.16)]">
        RC
      </span>
      <span className="leading-tight text-[#163445]">
        <span className="block text-[0.76rem] font-extrabold tracking-[0.08em]">
          LE CENTRE DE RÉFUGIÉS
        </span>
        <span className="block text-[0.76rem] font-semibold tracking-[0.08em] text-[#163445]/70">
          THE REFUGEE CENTRE
        </span>
      </span>
    </a>
  );
}

function SoftIcon({ label }) {
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[16px] border border-[#C4D5E0] bg-[#FFFFFF] text-sm font-extrabold text-[#163445]">
      {label}
    </span>
  );
}

function SectionHeader({ eyebrow, title, children, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-[#98AAB8]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-extrabold leading-tight text-[#163445] sm:text-4xl">
        {title}
      </h2>
      {children && <div className="mt-5 text-lg leading-8 text-[#163445]/76">{children}</div>}
    </div>
  );
}

function MotionBlock({ children, className = "", delay = 0, as = "div", id }) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      id={id}
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

function PlaceholderArtwork({ label = "Visual", compact = false }) {
  return (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#FFFFFF_0%,#C4D5E0_46%,#FDCC99_100%)]" />
      <div className="absolute left-5 top-5 rounded-full bg-[#163445] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#E9C778]">
        {label}
      </div>
      <svg
        className="absolute inset-x-0 bottom-0 h-3/5 w-full text-[#163445]"
        viewBox="0 0 360 320"
        role="img"
        aria-label="Placeholder illustrant des paniers alimentaires"
      >
        <path
          d="M0 230C45 204 84 216 123 238C164 261 215 277 262 238C302 204 330 196 360 210V320H0Z"
          fill="#E2EAD1"
        />
        <rect x="80" y="132" width="200" height="102" rx="28" fill="#E0B49B" />
        <path
          d="M105 139C126 96 234 96 255 139"
          fill="none"
          stroke="#163445"
          strokeLinecap="round"
          strokeWidth="12"
        />
        <rect x="107" y="157" width="146" height="18" rx="9" fill="#FDCC99" />
        <rect x="107" y="187" width="106" height="18" rx="9" fill="#E9C778" />
        <circle cx="250" cy="106" r="22" fill="#E9C778" />
        <path
          d="M51 159C78 159 93 177 93 204"
          stroke="#163445"
          strokeLinecap="round"
          strokeWidth="13"
          fill="none"
        />
        <path
          d="M309 159C282 159 267 177 267 204"
          stroke="#163445"
          strokeLinecap="round"
          strokeWidth="13"
          fill="none"
        />
      </svg>
      <div className="absolute inset-x-6 top-[30%] rounded-[28px] border border-[#FFFFFF]/70 bg-[#FFFFFF]/76 p-5 backdrop-blur-sm">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#98AAB8]">
          Impact 2025
        </p>
        <p
          className={
            compact
              ? "mt-2 text-5xl font-black text-[#163445]"
              : "mt-2 text-7xl font-black text-[#163445]"
          }
        >
          500+
        </p>
        <p className="mt-2 max-w-[16rem] text-sm font-bold leading-5 text-[#163445]">
          paniers de dépannage alimentaire distribués
        </p>
      </div>
    </>
  );
}

function ImagePlaceholder({
  ratioClass = "aspect-[4/5]",
  label = "Visual",
  compact = false,
  imageSources = [],
  alt,
  downloadName,
  onOpen,
}) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const currentSource = imageSources[sourceIndex];
  const shouldShowImage = Boolean(currentSource);
  const canOpenImage = shouldShowImage && onOpen;

  useEffect(() => {
    setSourceIndex(0);
  }, [imageSources]);

  const content = shouldShowImage ? (
    <>
      <img
        src={currentSource}
        alt={alt ?? label}
        className="absolute inset-0 h-full w-full bg-[#163445] object-contain transition duration-200 group-hover:scale-[1.01]"
        loading="lazy"
        decoding="async"
        onError={() => setSourceIndex((index) => index + 1)}
      />
      {canOpenImage && (
        <span className="absolute bottom-4 right-4 rounded-full bg-[#FFFFFF]/92 px-4 py-2 text-xs font-extrabold text-[#163445] [box-shadow:0_10px_28px_rgba(22,52,69,0.16)]">
          Agrandir
        </span>
      )}
    </>
  ) : (
    <PlaceholderArtwork compact={compact} label={label} />
  );

  if (canOpenImage) {
    return (
      <button
        type="button"
        className={`${ratioClass} group relative block w-full cursor-zoom-in overflow-hidden rounded-[34px] border border-[#C4D5E0] bg-[#FFFFFF] text-left [box-shadow:0_22px_60px_rgba(22,52,69,0.12)]`}
        aria-label={`Agrandir ${alt ?? label}`}
        onClick={() =>
          onOpen({
            alt: alt ?? label,
            downloadName: downloadName ?? "centre-refugees-impact-2025.png",
            src: currentSource,
            title: label,
          })
        }
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={`${ratioClass} relative w-full overflow-hidden rounded-[34px] border border-[#C4D5E0] bg-[#FFFFFF] [box-shadow:0_22px_60px_rgba(22,52,69,0.12)]`}
    >
      {content}
    </div>
  );
}

function HeroMockup({ onOpenImage }) {
  return (
    <motion.div
      className="mx-auto w-full max-w-[22rem] rounded-[42px] border border-[#C4D5E0] bg-[#163445] p-3 [box-shadow:0_30px_90px_rgba(22,52,69,0.18)] lg:mr-0"
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="rounded-[32px] bg-[#FFFFFF] p-3">
        <ImagePlaceholder
          ratioClass="aspect-[9/16]"
          label="Story mockup"
          imageSources={channels[0].imageSources}
          alt="Visuel Instagram Story Impact 2025 - plus de 500 paniers distribués"
          downloadName="instagram-impact-2025.png"
          onOpen={onOpenImage}
        />
      </div>
    </motion.div>
  );
}

function ChannelTabs({ selectedId, onSelect }) {
  return (
    <div className="flex gap-3 overflow-x-auto rounded-[30px] border border-[#C4D5E0] bg-[#FFFFFF] p-3 lg:flex-col lg:overflow-visible">
      {channels.map((channel, index) => {
        const isSelected = channel.id === selectedId;

        return (
          <button
            key={channel.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(channel.id)}
            className={`flex min-w-[13rem] items-center gap-3 rounded-[22px] border px-4 py-4 text-left transition duration-200 lg:min-w-0 ${
              isSelected
                ? "border-[#163445] bg-[#163445] text-[#FFFFFF] [box-shadow:0_12px_28px_rgba(22,52,69,0.16)]"
                : "border-[#C4D5E0] bg-[#FFFFFF] text-[#163445] hover:border-[#E9C778] hover:bg-[#E2EAD1]"
            }`}
          >
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-[14px] text-xs font-black ${
                isSelected ? "bg-[#E9C778] text-[#163445]" : "bg-[#C4D5E0] text-[#163445]"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="block text-sm font-extrabold">{channel.shortName}</span>
              <span className={isSelected ? "block text-xs text-[#FFFFFF]/76" : "block text-xs text-[#163445]/64"}>
                {channel.format}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function DetailPill({ label, value }) {
  return (
    <div className="rounded-[22px] border border-[#C4D5E0] bg-[#FFFFFF] p-4">
      <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#98AAB8]">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold leading-6 text-[#163445]">{value}</p>
    </div>
  );
}

function LanguageText({ label, children }) {
  return (
    <div className="rounded-[24px] border border-[#C4D5E0] bg-[#FFFFFF] p-5">
      <p className="mb-3 inline-flex rounded-full bg-[#E9C778] px-3 py-1 text-xs font-extrabold text-[#163445]">
        {label}
      </p>
      <p className="whitespace-pre-line text-sm leading-7 text-[#163445]/80">{children}</p>
    </div>
  );
}

function ExpandedImageModal({ image, onClose }) {
  useEffect(() => {
    if (!image) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-[#163445]/88 px-4 py-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[30px] border border-[#C4D5E0] bg-[#FFFFFF] [box-shadow:0_30px_90px_rgba(0,0,0,0.28)]"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C4D5E0] px-4 py-3 sm:px-5">
              <p className="text-sm font-extrabold text-[#163445]">{image.title}</p>
              <div className="flex gap-2">
                <a
                  href={image.src}
                  download={image.downloadName}
                  className="inline-flex items-center justify-center rounded-full bg-[#163445] px-4 py-2 text-sm font-extrabold text-[#FFFFFF] transition hover:bg-[#163445]/88"
                >
                  Télécharger
                </a>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-full border border-[#163445] bg-[#FFFFFF] px-4 py-2 text-sm font-extrabold text-[#163445] transition hover:bg-[#E2EAD1]"
                  onClick={onClose}
                >
                  Fermer
                </button>
              </div>
            </div>
            <div className="min-h-0 bg-[#163445] p-3 sm:p-5">
              <img
                src={image.src}
                alt={image.alt}
                className="max-h-[76vh] w-full rounded-[20px] bg-[#163445] object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ChannelPanel({ channel, onOpenImage }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={channel.id}
        initial={{ opacity: 0, y: 18, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.99 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]"
      >
        <div className="flex items-center justify-center rounded-[34px] bg-[#E2EAD1] p-5">
          <div className={`w-full ${channel.previewClass}`}>
            <ImagePlaceholder
              ratioClass={channel.ratioClass}
              label={channel.visualLabel}
              imageSources={channel.imageSources}
              alt={`Visuel ${channel.name} Impact 2025`}
              downloadName={`${channel.id}-impact-2025.png`}
              onOpen={onOpenImage}
              compact
            />
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#98AAB8]">
              Canal sélectionné
            </p>
            <h3 className="mt-2 text-3xl font-black text-[#163445]">{channel.name}</h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <DetailPill label="Format" value={channel.format} />
            <DetailPill label="Usage recommandé" value={channel.usage} />
          </div>
          <DetailPill label="Rôle de l’image" value={channel.imageRole} />

          <div className="grid gap-4">
            <LanguageText label="Texte de publication — Français">{channel.fr}</LanguageText>
            <LanguageText label="Caption / copy — English">{channel.en}</LanguageText>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function CampaignSteps() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {campaignSteps.map((step, index) => (
        <motion.article
          key={step.title}
          className="rounded-[28px] border border-[#C4D5E0] bg-[#FFFFFF] p-5 [box-shadow:0_16px_40px_rgba(22,52,69,0.08)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="grid h-10 w-10 place-items-center rounded-[15px] bg-[#FDCC99] text-sm font-black text-[#163445]">
            {index + 1}
          </span>
          <h3 className="mt-5 text-lg font-extrabold text-[#163445]">{step.title}</h3>
          <p className="mt-3 text-sm leading-6 text-[#163445]/74">{step.text}</p>
        </motion.article>
      ))}
    </div>
  );
}

function AnimatedContentSection() {
  return (
    <MotionBlock
      id="animation"
      as="section"
      className="scroll-mt-28 bg-[#E2EAD1] px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            eyebrow="Option de contenu animé"
            title="Une version animée de la même campagne."
          >
            <p>
              Le visuel principal est aussi décliné en vidéo courte pour renforcer le
              mouvement, le rythme et l’attention sur les plateformes mobiles.
            </p>
          </SectionHeader>
          <div className="mt-7 flex flex-wrap gap-3">
            {["Story / Reel", "TikTok", "Motion design", "Même message"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#C4D5E0] bg-[#FFFFFF] px-4 py-2 text-sm font-extrabold text-[#163445]"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-7 max-w-2xl text-sm font-semibold leading-7 text-[#163445]/76">
            Cette version animée garde la cohérence visuelle de la campagne Impact 2025
            tout en offrant un format plus dynamique pour capter l’attention en fil
            social, en story ou en courte vidéo.
          </p>
          <a
            href={ANIMATION_VIDEO.src}
            download={ANIMATION_VIDEO.downloadName}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#163445] px-6 py-4 text-sm font-extrabold text-[#FFFFFF] transition hover:bg-[#163445]/90"
          >
            Télécharger la vidéo
          </a>
        </div>

        <div className="mx-auto w-full max-w-[24rem] rounded-[38px] border border-[#C4D5E0] bg-[#163445] p-3 [box-shadow:0_28px_80px_rgba(22,52,69,0.18)] lg:mr-0">
          <div className="overflow-hidden rounded-[30px] bg-[#163445]">
            <video
              className="aspect-[9/16] h-full w-full bg-[#163445] object-contain"
              src={ANIMATION_VIDEO.src}
              controls
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Version animée de la campagne Impact 2025"
            />
          </div>
        </div>
      </div>
    </MotionBlock>
  );
}

function OfficialDocumentSection() {
  return (
    <MotionBlock
      id="document"
      as="section"
      className="scroll-mt-28 px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Document officiel"
              title="Le contenu complet de la déclinaison."
            >
              <p>
                Ce PDF rassemble le content pack officiel de la campagne : visuels,
                formats, textes bilingues et intentions de diffusion.
              </p>
            </SectionHeader>
            <p className="mt-6 text-sm font-semibold leading-7 text-[#163445]/76">
              Il peut être consulté directement ici ou téléchargé pour garder une version
              de référence lors de la publication, de la validation ou du partage avec
              l’équipe.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={OFFICIAL_DOCUMENT.src}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#163445] bg-[#FFFFFF] px-6 py-4 text-sm font-extrabold text-[#163445] transition hover:bg-[#E2EAD1]"
              >
                Ouvrir le PDF
              </a>
              <a
                href={OFFICIAL_DOCUMENT.src}
                download={OFFICIAL_DOCUMENT.downloadName}
                className="inline-flex items-center justify-center rounded-full bg-[#163445] px-6 py-4 text-sm font-extrabold text-[#FFFFFF] transition hover:bg-[#163445]/90"
              >
                Télécharger le PDF
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[34px] border border-[#C4D5E0] bg-[#FFFFFF] [box-shadow:0_24px_70px_rgba(22,52,69,0.1)]">
            <div className="border-b border-[#C4D5E0] bg-[#E2EAD1] px-5 py-4">
              <p className="text-sm font-extrabold text-[#163445]">
                Content Pack - Fiorella Lewfu / Refugee Centre
              </p>
            </div>
            <iframe
              title="Content pack officiel de la campagne Impact 2025"
              src={OFFICIAL_DOCUMENT.src}
              className="h-[30rem] w-full bg-[#FFFFFF] sm:h-[42rem]"
            />
          </div>
        </div>
      </div>
    </MotionBlock>
  );
}

function App() {
  const [selectedChannelId, setSelectedChannelId] = useState(DEFAULT_CHANNEL_ID);
  const [expandedImage, setExpandedImage] = useState(null);
  const selectedChannel = useMemo(
    () => channels.find((channel) => channel.id === selectedChannelId) ?? channels[0],
    [selectedChannelId]
  );

  return (
    <main id="top" className="min-h-screen overflow-hidden bg-[#FFFFFF] text-[#163445]">
      <header className="sticky top-0 z-40 border-b border-[#C4D5E0] bg-[#FFFFFF]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <BrandLogo />
          <nav aria-label="Navigation principale" className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-[#C4D5E0] px-4 py-2 text-sm font-bold text-[#163445] transition hover:border-[#E9C778] hover:bg-[#E2EAD1]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="inline-flex rounded-full border border-[#E9C778] bg-[#E9C778]/28 px-4 py-2 text-sm font-extrabold text-[#163445]">
              Créé par Fiorella Lewfu pour Le Centre de Réfugiés
            </p>
            <h1 className="mt-8 max-w-4xl text-5xl font-black leading-[1.02] text-[#163445] sm:text-6xl lg:text-7xl">
              Impact 2025
              <span className="mt-3 block text-[#E0B49B]">500+ paniers distribués</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#163445]/78 sm:text-xl">
              Une proposition de contenu social media pour valoriser l’impact de l’aide
              alimentaire auprès des familles nouvellement arrivées.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#declinaisons"
                className="inline-flex items-center justify-center rounded-full bg-[#163445] px-6 py-4 text-sm font-extrabold text-[#FFFFFF] transition hover:bg-[#163445]/90"
              >
                Voir les déclinaisons
              </a>
              <a
                href="#campagne"
                className="inline-flex items-center justify-center rounded-full border border-[#163445] bg-[#FFFFFF] px-6 py-4 text-sm font-extrabold text-[#163445] transition hover:bg-[#E2EAD1]"
              >
                Voir la campagne
              </a>
            </div>
          </motion.div>
          <HeroMockup onOpenImage={setExpandedImage} />
        </div>
      </section>

      <MotionBlock
        id="mandat"
        as="section"
        className="scroll-mt-28 px-5 py-16 sm:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[42px] border border-[#C4D5E0] bg-[#FFFFFF] p-6 [box-shadow:0_24px_70px_rgba(22,52,69,0.1)] sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-14">
          <SectionHeader
            eyebrow="Mandat"
            title="Mettre en valeur l’impact d’une initiative essentielle."
          />
          <div>
            <p className="text-lg leading-8 text-[#163445]/78">
              L’équipe de santé et bien-être a distribué plus de 500 paniers de
              dépannage alimentaire depuis le début de 2025. La communication doit
              transformer cette donnée en message d’impact : un soutien concret pour
              les familles nouvellement arrivées, un premier lien de confiance et une
              porte d’entrée vers d’autres ressources du Centre.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[#C4D5E0] bg-[#E2EAD1] px-4 py-2 text-sm font-extrabold text-[#163445]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </MotionBlock>

      <MotionBlock
        id="design"
        as="section"
        className="scroll-mt-28 bg-[#E2EAD1] px-5 py-16 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            centered
            eyebrow="Justification du design"
            title="Une donnée forte, un message humain, une lecture accessible."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {designCards.map((card, index) => (
              <motion.article
                key={card.title}
                className="rounded-[32px] border border-[#C4D5E0] bg-[#FFFFFF] p-7 [box-shadow:0_18px_46px_rgba(22,52,69,0.08)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <SoftIcon label={card.letter} />
                <h3 className="mt-6 text-xl font-extrabold text-[#163445]">{card.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#163445]/76">{card.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </MotionBlock>

      <MotionBlock
        id="declinaisons"
        as="section"
        className="scroll-mt-28 px-5 py-16 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Déclinaisons multicanales"
            title="Un visuel central, plusieurs formats."
          >
            <p>
              Chaque canal adapte le même message selon son public, son format et son
              contexte d’usage.
            </p>
          </SectionHeader>

          <div className="mt-10 grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
            <ChannelTabs selectedId={selectedChannelId} onSelect={setSelectedChannelId} />
            <div className="rounded-[38px] border border-[#C4D5E0] bg-[#FFFFFF] p-5 [box-shadow:0_24px_70px_rgba(22,52,69,0.1)] sm:p-7">
              <ChannelPanel channel={selectedChannel} onOpenImage={setExpandedImage} />
            </div>
          </div>
        </div>
      </MotionBlock>

      <AnimatedContentSection />
      <OfficialDocumentSection />

      <MotionBlock
        id="campagne"
        as="section"
        className="scroll-mt-28 bg-[#C4D5E0] px-5 py-16 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeader eyebrow="Mini-campagne" title="Impact 2025">
              <p>
                La pièce visuelle peut devenir un système de campagne : un message
                cohérent, décliné selon les plateformes, avec une approche éthique et
                un appel à l’engagement.
              </p>
            </SectionHeader>
            <div className="rounded-[30px] border border-[#FFFFFF] bg-[#FFFFFF]/72 p-5 text-sm font-semibold leading-7 text-[#163445]">
              Système éditorial court, adaptable et prêt à soutenir une prise de parole
              cohérente sur les réseaux sociaux, le site web et l’infolettre.
            </div>
          </div>
          <div className="mt-10">
            <CampaignSteps />
          </div>
        </div>
      </MotionBlock>

      <MotionBlock as="section" className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl rounded-[42px] bg-[#163445] p-7 text-center text-[#FFFFFF] [box-shadow:0_28px_80px_rgba(22,52,69,0.18)] sm:p-12">
          <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#E9C778]">
            Conclusion
          </p>
          <h2 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
            Une communication claire, humaine et adaptable.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#FFFFFF]/82">
            Cette proposition met en valeur l’impact concret de l’équipe de santé et
            bien-être tout en respectant la confidentialité, la dignité et l’identité
            visuelle du Centre.
          </p>
          <div className="mx-auto mt-9 h-px max-w-xl bg-[#E9C778]" />
          <p className="mt-7 text-sm font-bold text-[#FFFFFF]/78">
            Créé par Fiorella Lewfu pour Le Centre de Réfugiés / The Refugee Centre.
          </p>
        </div>
      </MotionBlock>
      <ExpandedImageModal image={expandedImage} onClose={() => setExpandedImage(null)} />
    </main>
  );
}

export default App;

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { FloatingHearts, Sparkles } from "@/components/anniversary/FloatingHearts";
import { Countdown } from "@/components/anniversary/Countdown";
import { Reveal } from "@/components/anniversary/Reveal";
import { Lightbox } from "@/components/anniversary/Lightbox";

import bow from "@/assets/IMG-20260313-WA0041.jpg.jpeg";
import uniform from "@/assets/Snapchat-752705603.jpg.jpeg";
import couple from "@/assets/Snapchat-886473816.jpg.jpeg";
import cards from "@/assets/IMG-20260410-WA0002.jpg.jpeg";
import rose from "@/assets/IMG-20260423-WA0016.jpg.jpeg";
import shoes from "@/assets/IMG-20260507-WA0002.jpg.jpeg";
import unicorn from "@/assets/IMG-20260507-WA0004.jpg.jpeg";
import eyes from "@/assets/Snapchat-957048544.jpg.jpeg";
import cuddle from "@/assets/Snapchat-1355194778.jpg.jpeg";
import movie from "@/assets/IMG-20260322-WA0005.jpg.jpeg";
import clip from "@/assets/Snapchat-258936514.mp4";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy 3 Months ❤️ Devyanshu & Swanandiiiiiii" },
      { name: "description", content: "A love letter to my Rasmalaiiii — three months of us, told memory by memory." },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=5" },
      { property: "og:title", content: "Happy 3 Months, My Rasmalaiiii ❤️" },
      { property: "og:description", content: "Our little love story, written in light, sparkles & every smile of yours." },
    ],
  }),
  component: LoveStory,
});

const photos = [
  { src: couple, caption: "Us. Just us. And nothing else mattered." },
  { src: cuddle, caption: "My favorite kind of gravity — yours." },
  { src: eyes, caption: "The eyes, they never lie." },
  { src: rose, caption: "A rose, a night, and a heart that wouldn't sit still." },
  { src: cards, caption: "Little cards, big feelings. My Pookieee 🧸" },
  { src: bow, caption: "The pink bow clip — soft like everything about you." },
  { src: unicorn, caption: "Our tiny unicorn. Pink, mint, and full of hearts." },
  { src: shoes, caption: "Step by step, side by side." },
  { src: uniform, caption: "Even the most ordinary days became ours." },
];

const timeline = [
  { date: "14 Feb 2026", title: "First Meet", emoji: "❤️", body: "Neither of us knew it yet — but on Valentine's day, the universe quietly slipped a bookmark into the first page of our story. A glance, a smile, and a future that hadn't been written but had already begun." },
  { date: "01 Mar 2026", title: "Officially Us", emoji: "💞", body: "The day a 'maybe' became a 'mine'. The day my phone learned a new favorite name. The day every song on shuffle suddenly sounded like it was written about you." },
  { date: "12 Mar 2026", title: "Hackathon Under the Stars", emoji: "💻✨", body: "Caffeine, code, and 3 a.m. eyes that kept finding each other. Somewhere between bugs and broken keyboards, I realized I was building more than a project — I was building a memory with you." },
  { date: "13 Mar 2026", title: "Devyanshu's Birthday", emoji: "🎂", body: "Every birthday before this was just a date. This one was a beginning. You made the candle, the cake, the wish — all feel different. You were the wish." },
  { date: "20 Mar 2026", title: "First Kiss", emoji: "💋", body: "The whole world went quiet. My heartbeat didn't. Soft, slow, a little nervous, a lot of butterflies — and afterwards a silence that said more than any words could." },
  { date: "28 Mar 2026", title: "One of Our Favorite Days", emoji: "✨", body: "Nothing extraordinary on paper. Everything extraordinary in person. The kind of day you fold into your pocket and carry around forever." },
  { date: "18 Apr 2026", title: "A Day That Stayed", emoji: "🌙", body: "Some memories don't ask permission — they just move in. This day did that. Quietly, beautifully, permanently." },
  { date: "20 Apr 2026", title: "Another Beautiful Chapter", emoji: "📖", body: "Another page. Another laugh I'll never forget. Another reason I keep choosing you on repeat." },
];

const reasonsBase = [
  "your smile — the one that fixes my whole day",
  "your laugh that I'd loop on Spotify if I could",
  "the way you say 'Devyanshu' like it's a song",
  "how soft you are with people who don't deserve it",
  "the way your eyes do all the talking",
  "your tiny rants that I secretly love",
  "the way you scrunch your nose",
  "how you make ordinary days feel like festivals",
  "your stubbornness — yes, even that",
  "the way you remember the smallest things I said",
  "how you call me even when you have nothing to say",
  "your warm 'good morning' that resets my universe",
  "how proud I feel just standing next to you",
  "your dramatic 'hawww' face",
  "the way you fight with me and forgive me in the same breath",
  "your handwriting on those little cards",
  "your obsession with cute soft things 🧸",
  "the way you hold my hand like it's the safest place",
  "your honesty even when it stings a little",
  "the way you say 'pookieee' and melt me",
  "how your hugs feel like home with WiFi",
  "your moods — even the cloudy ones",
  "your courage that you don't see in yourself",
  "the way you eat — yes that too",
  "your random voice notes",
  "how you mispronounce things adorably",
  "your hair clip game (especially the pink bow one)",
  "how you cry at movies and pretend you didn't",
  "your kindness to strangers",
  "your patience with my chaos",
  "the way you trust me with your softest self",
  "your sleepy voice at midnight",
  "the way you say 'aur kya' in a fight",
  "your tiny celebrations of my tiniest wins",
  "your jealousy that I secretly enjoy",
  "how you make me want to be better",
  "your existence on bad days",
  "the way you forgive faster than I deserve",
  "your faith in 'us'",
  "your stories I've heard a hundred times",
  "the way you whisper secrets",
  "your face right after you wake up",
  "how you light up around food you love",
  "your dance moves no one else gets to see",
  "how you make silence feel safe",
  "your dreams — I want all of them to come true",
  "the way you say 'bas na' when I tease you",
  "your forehead kisses that rewire my soul",
  "your version of love — soft, fierce, mine",
  "and the fact that out of every person in this universe — it's you ❤️",
];

const littleThings = [
  { t: "Her Smile", e: "🌸", d: "Crooked-perfect. Slightly mischievous. The kind that makes me forget what I was saying mid-sentence." },
  { t: "Her Eyes", e: "👀", d: "They never lie. They smile before her lips do. They hold entire monsoons in them." },
  { t: "Her Laugh", e: "🎶", d: "It starts small and then it CRASHES into the room and takes everyone with it." },
  { t: "Her Habits", e: "💭", d: "Plays with her hair when she's thinking. Bites her lip when she's nervous. Sends 'okay' when she's not." },
  { t: "Her Cute Moments", e: "🍡", d: "When she gets sleepy mid-call. When she says 'haan haan' but isn't listening. When she pretends to be angry." },
  { t: "The Way She Talks", e: "💬", d: "Half sass, half sugar. 100% Rasmalaiiii." },
  { t: "The Way She Makes Me Happy", e: "🪄", d: "By just… being. By choosing me. By existing in the same timezone as my heart." },
];

const loveNotes = [
  "tu meri sabse achi feeling hai 🥺",
  "you smell like home",
  "i save your voice notes, btw",
  "kabhi mat jaana, please",
  "tujhe dekh ke battery full ho jaati hai",
  "you are my favorite tab — always open",
  "even your bad mood is cute",
  "kasam se, tu meri favorite habit ban gayi hai",
  "i'd pick you in every universe",
  "your name still gives me butterflies",
  "you are softer than your unicorn",
  "tere bina playlist adhuri hai",
  "i replay our memories like reels",
  "tu meri 'one more chapter' hai",
  "i love how you let me love you",
  "you make boring days a movie",
  "rasmalai, you're sweeter than the sweet",
  "i'd skip every cheat day for you",
  "you're my comfort song on loop",
  "forever sounds short with you",
];

function LoveStory() {
  const [loaded, setLoaded] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);
  const [surprise, setSurprise] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2400);
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const begin = () => document.getElementById("counter")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="relative min-h-screen text-foreground">
      {/* Loading screen */}
      <div
        className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[oklch(0.09_0.03_340)] transition-opacity duration-1000 ${loaded ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <Sparkles count={60} />
        <div className="script text-5xl text-gradient-romance">Loading Our Love Story…</div>
        <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-[shimmer_2s_linear_infinite] bg-[var(--gradient-romance)]" style={{ backgroundSize: "200% 100%" }} />
        </div>
        <div className="mt-6 text-sm text-[oklch(0.88_0.08_350)]">Devyanshu &nbsp;✦&nbsp; Swanandiiiiiii</div>
      </div>

      <FloatingHearts count={20} />

      {/* HERO */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
        <Sparkles count={50} />
        <Reveal>
          <div className="script text-2xl text-[oklch(0.85_0.14_85)] sm:text-3xl">Happy 3 Months ❤️</div>
        </Reveal>
        <Reveal delay={250}>
          <h1 className="mt-3 text-5xl leading-[1.05] sm:text-7xl">
            <span className="text-gradient-romance">Devyanshu</span>
            <span className="block script text-4xl text-[oklch(0.88_0.08_350)] sm:text-5xl">&</span>
            <span className="text-gradient-romance">Swanandiiiiiii</span>
          </h1>
        </Reveal>
        <Reveal delay={500}>
          <p className="mx-auto mt-6 max-w-md text-base italic text-[oklch(0.9_0.04_340)] sm:text-lg">
            "In a world that kept moving fast, you made my heart slow down — and finally, finally feel."
          </p>
        </Reveal>
        <Reveal delay={750}>
          <button
            onClick={begin}
            className="group mt-10 inline-flex items-center gap-2 rounded-full glass px-7 py-4 text-sm uppercase tracking-[0.25em] text-white glow-rose transition hover:scale-105"
          >
            <span className="pulse-soft">❤</span>
            Begin Our Story
            <span className="pulse-soft">❤</span>
          </button>
        </Reveal>
        <div className="absolute bottom-6 text-xs text-white/40">scroll, my love ↓</div>
      </section>

      {/* COUNTER */}
      <section id="counter" className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="script text-xl text-[oklch(0.85_0.14_85)]">since 01 March 2026</div>
          <h2 className="mt-2 text-4xl sm:text-5xl text-gradient-romance">Loving you, in real time.</h2>
          <p className="mt-3 text-sm text-white/70">Every second on this counter is a second I chose you.</p>
        </Reveal>
        <div className="mx-auto mt-10 max-w-xl">
          <Countdown />
        </div>
      </section>

      {/* TIMELINE */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl sm:text-5xl text-gradient-romance">Our Story</h2>
          <p className="mt-3 italic text-white/70">chapter by chapter, heartbeat by heartbeat.</p>
        </Reveal>
        <div className="relative mx-auto mt-14 max-w-2xl">
          <div className="absolute left-4 top-0 h-full w-[2px] bg-gradient-to-b from-[oklch(0.85_0.14_85)] via-[oklch(0.78_0.16_350)] to-transparent sm:left-1/2" />
          {timeline.map((t, i) => (
            <Reveal key={t.date} delay={i * 80} className="relative mb-10 sm:mb-16">
              <div className={`sm:flex ${i % 2 === 0 ? "sm:justify-start" : "sm:justify-end"}`}>
                <div className="ml-12 sm:ml-0 sm:w-[46%]">
                  <div className="glass rounded-2xl p-5 glow-rose">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[oklch(0.85_0.14_85)]">
                      <span>{t.date}</span>
                    </div>
                    <h3 className="mt-2 text-2xl text-white">
                      {t.emoji} {t.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{t.body}</p>
                  </div>
                </div>
              </div>
              <span className="absolute left-3 top-5 h-4 w-4 rounded-full bg-[oklch(0.85_0.14_85)] shadow-[0_0_20px_oklch(0.85_0.14_85)] sm:left-1/2 sm:-translate-x-1/2" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* GALLERY POLAROID */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl sm:text-5xl text-gradient-romance">Memory Scrapbook</h2>
          <p className="mt-3 italic text-white/70">tap any photo — relive it bigger.</p>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
          {photos.map((p, i) => (
            <Reveal key={i} delay={i * 60}>
              <button
                onClick={() => setLightbox(p.src)}
                className="group block w-full"
                style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (1 + (i % 3))}deg)` }}
              >
                <div className="bg-white p-2 pb-10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition group-hover:-translate-y-1 group-hover:scale-105 group-hover:rotate-0">
                  <div className="aspect-[3/4] overflow-hidden bg-black">
                    <img src={p.src} alt={p.caption} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="script mt-2 text-center text-sm text-black/70">{p.caption.split(" ").slice(0, 4).join(" ")}…</div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CAROUSEL captions */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl sm:text-5xl text-gradient-romance">Captions for Us</h2>
        </Reveal>
        <div className="mx-auto mt-10 flex max-w-full snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-6">
          {photos.map((p, i) => (
            <div key={i} className="min-w-[80%] snap-center sm:min-w-[40%]">
              <div className="glass overflow-hidden rounded-3xl">
                <img src={p.src} alt="" loading="lazy" onClick={() => setLightbox(p.src)} className="aspect-[4/5] w-full cursor-pointer object-cover" />
                <div className="p-4 text-sm italic text-white/85">"{p.caption}"</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* JAB WE MET */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-3xl mb-12">
          <h2 className="text-center text-4xl sm:text-5xl text-gradient-romance">A Moment in Motion 🎞️</h2>
          <p className="mt-3 text-center italic text-white/70">because some memories deserve to move.</p>
          <div className="mt-8 overflow-hidden rounded-3xl glass p-2">
            <video
              src={clip}
              controls
              playsInline
              preload="metadata"
              className="aspect-[9/16] w-full max-h-[80svh] rounded-2xl bg-black object-contain mx-auto"
            />
            <p className="script p-4 text-center text-white/80">a tiny clip of you — my whole feed, my whole feeling.</p>
          </div>
        </Reveal>
        <Reveal className="mx-auto max-w-3xl">
          <div className="glass overflow-hidden rounded-3xl">
            <div className="grid sm:grid-cols-2">
              <img src={movie} alt="Jab We Met" className="h-64 w-full object-cover sm:h-full" />
              <div className="p-6 sm:p-10">
                <div className="script text-xl text-[oklch(0.85_0.14_85)]">a film, a feeling, a forever</div>
                <h2 className="mt-1 text-3xl text-gradient-romance sm:text-4xl">Aaditya Found His Geet ❤️</h2>
                <p className="mt-4 text-sm leading-relaxed text-white/85">
                  Geet was loud, alive, and a little dramatic. Aaditya was quiet, broken, and a little lost. And yet, somewhere between a missed train and a long road, one became the home the other had been running towards. That's us. Two opposite weathers, one sky. You are my Geet — the chaos that fixed my silence. And I am your Aaditya — the silence that finally has something to say.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* HAAREYA */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="script text-xl text-[oklch(0.85_0.14_85)]">our song · Haareya</div>
          <h2 className="mt-2 text-4xl text-gradient-romance sm:text-5xl">I lost. And I won. All in you.</h2>
          <p className="mt-6 text-base leading-loose text-white/80">
            Some songs don't play — they breathe. <br />
            Haareya feels like the moment you stop pretending. <br />
            Like surrender that doesn't taste like defeat. <br />
            It's me, looking at you, quietly admitting — <br />
            <span className="script text-2xl text-[oklch(0.95_0.06_350)]">"haar ke bhi, tujhme hi jeet hai meri."</span>
          </p>
        </Reveal>
      </section>

      {/* REASONS */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl sm:text-5xl text-gradient-romance">50 Reasons I Love You</h2>
          <p className="mt-3 italic text-white/70">a tiny list. an infinite feeling.</p>
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2">
          {reasonsBase.map((r, i) => (
            <Reveal key={i} delay={(i % 6) * 60}>
              <div className="glass flex items-start gap-3 rounded-2xl p-4">
                <span className="shimmer-text text-lg font-semibold">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm text-white/85">{r}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LITTLE THINGS */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl sm:text-5xl text-gradient-romance">Little Things About Rasmalaiiii</h2>
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {littleThings.map((l, i) => (
            <Reveal key={l.t} delay={i * 80}>
              <div className="glass h-full rounded-3xl p-6 transition hover:scale-[1.02] hover:glow-rose">
                <div className="text-3xl">{l.e}</div>
                <h3 className="mt-3 text-xl text-white">{l.t}</h3>
                <p className="mt-2 text-sm text-white/75">{l.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FUTURE */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl sm:text-5xl text-gradient-romance">Our Future, Bucket-Listed</h2>
        </Reveal>
        <ul className="mx-auto mt-8 grid max-w-2xl gap-3 text-white/85">
          {[
            "more dates — the long ones, the cheap ones, the rainy ones",
            "more movies, same shoulder",
            "more birthdays where I'm the loudest person in your room",
            "more 3 a.m. hackathons and silent victories",
            "more trips — short ones, far ones, lost ones",
            "more fights followed by tighter hugs",
            "more playlists named after our small fights",
            "more anniversaries, in more cities, in more clothes",
            "and one day — a forever that isn't on a counter anymore",
          ].map((f, i) => (
            <Reveal key={i} delay={i * 60}>
              <li className="glass rounded-2xl px-5 py-3 text-sm">✦ {f}</li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* LOVE NOTES */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl sm:text-5xl text-gradient-romance">Hidden Love Notes</h2>
          <p className="mt-3 italic text-white/70">tap each heart. one secret at a time.</p>
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:grid-cols-5">
          {loveNotes.map((n, i) => (
            <LoveNoteCard key={i} note={n} index={i} />
          ))}
        </div>
      </section>

      {/* SURPRISE */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-xl text-center">
          {!surprise ? (
            <button
              onClick={() => setSurprise(true)}
              className="glass rounded-full px-8 py-5 text-sm uppercase tracking-[0.3em] text-white glow-gold pulse-soft"
            >
              ✦ One More Thing… ✦
            </button>
          ) : (
            <div className="glass rounded-3xl p-8 glow-rose">
              <div className="script text-3xl text-[oklch(0.95_0.06_350)]">for you, my Rasmalaiiii</div>
              <p className="mt-4 text-base leading-relaxed text-white/90">
                Thank you for every smile, every conversation, every memory, every moment, and every piece of happiness you've brought into my life. These three months may only be the beginning, but they already mean more to me than words can describe.
              </p>
            </div>
          )}
        </Reveal>
      </section>

      {/* LOVE LETTER */}
      <section className="relative px-5 py-24">
        <Reveal className="mx-auto max-w-2xl">
          <div className="glass rounded-3xl p-8 sm:p-12">
            <div className="script text-2xl text-[oklch(0.85_0.14_85)]">a letter, from me, to you</div>
            <h2 className="mt-2 text-3xl text-gradient-romance sm:text-4xl">My Rasmalaiiii,</h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-white/85">
              <p>I don't remember exactly what I was doing on 14th February. I just remember the world tilted slightly — and now I know why. That was the day you walked into a story I didn't know I was writing.</p>
              <p>1st March made it official, but honestly, my heart had already signed the papers way before that. Then came 12th March — that hackathon night where the stars outside our window weren't even competing anymore, because the brightest thing in that room was you, half-asleep, half-smiling, fully mine.</p>
              <p>13th March was my birthday on paper. In real life, it was the day I realised the best gift life gave me wasn't wrapped — she was sitting right next to me, calling me 'pookieee'. 🥹</p>
              <p>And 20th March… I'll keep that one folded inside my chest. Soft, slow, scared, sure — all at once. That kiss didn't feel like a first. It felt like a finally.</p>
              <p>I love how you cry at small things and stay strong at the big ones. I love how you tease me and then check if I'm okay. I love that you are my favorite notification, my favorite memory, my favorite person, and my favorite future.</p>
              <p>Three months feels too small a number for everything you've become to me. So let's keep adding to it — slowly, stubbornly, sweetly — until the counter forgets how to count.</p>
              <p className="script text-2xl text-[oklch(0.95_0.06_350)]">Forever yours, your sakt londa who pighal gaya — Devyanshu ❤️</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FINAL ENDING */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 py-24 text-center">
        <Sparkles count={70} />
        <Reveal>
          <h2 className="text-4xl text-gradient-romance sm:text-6xl">Happy 3 Months,</h2>
          <div className="script mt-2 text-5xl text-[oklch(0.95_0.06_350)] sm:text-7xl">My Rasmalaiiii ❤️</div>
        </Reveal>
        <Reveal delay={300}>
          <p className="mt-8 text-base italic leading-loose text-white/85 sm:text-lg">
            You are my favorite notification, <br />
            my favorite memory, <br />
            my favorite person, <br />
            and my favorite future.
          </p>
        </Reveal>
        <Reveal delay={600}>
          <p className="script mt-10 text-2xl text-[oklch(0.85_0.14_85)]">Forever Yours,<br />Devyanshu ❤️</p>
        </Reveal>

        {/* the proposal note */}
        <Reveal delay={900}>
          <div className="glass mx-auto mt-16 max-w-xl rounded-3xl p-8 text-left glow-rose">
            <div className="script text-xl text-[oklch(0.85_0.14_85)]">PS — my first proposal, word for word</div>
            <p className="mt-4 text-[15px] leading-relaxed text-white/85">
              "So straight to the point — I don't know what it feels to fear, but I am telling you… heartbeat teez hai mere bahutt 😭😭🫠🫠. I really like you 😭🥹🥹. I don't know whyyy, but I am making it first time, proposing — I don't know if it's the right time, the right way, but I feel it's the right situation 🫠. Kabhi pigla nahi hu mein… aaj pigal gaya. I really like you 🦢. I never find a zero error — idc about your past, I just care about the present, about you 😭.
              <br /><br />
              …ye kaise yek sakt londa bol raha hai, idk… mann se bol raha hu."
            </p>
            <div className="mt-6 border-t border-white/10 pt-4 text-sm text-white/80">
              And right now, while you're out there somewhere and I'm here — I just want you to know: <span className="text-[oklch(0.95_0.06_350)]">I'm missing you. A lot.</span> The room is quieter without your voice, my phone keeps unlocking itself hoping it's you, and my heart? Still teez. Still yours. Come back soon, Rasmalaiiii. 🥺❤️
            </div>
          </div>
        </Reveal>
      </section>

      <Lightbox src={lightbox} onClose={() => setLightbox(null)} />

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 rounded-full glass px-4 py-3 text-sm text-white glow-rose"
          aria-label="Back to top"
        >
          ↑ ❤
        </button>
      )}
    </div>
  );
}

function LoveNoteCard({ note, index }: { note: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((v) => !v)}
      className="glass relative aspect-square overflow-hidden rounded-2xl p-3 text-center transition hover:scale-105"
    >
      {!open ? (
        <div className="flex h-full flex-col items-center justify-center">
          <span className="text-3xl pulse-soft" style={{ animationDelay: `${index * 0.2}s` }}>❤</span>
          <span className="mt-1 text-[10px] uppercase tracking-widest text-white/60">tap me</span>
        </div>
      ) : (
        <div className="flex h-full items-center justify-center text-[11px] leading-snug text-white/90 sm:text-xs">
          {note}
        </div>
      )}
    </button>
  );
}

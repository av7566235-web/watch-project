import type { Client, BusinessIntake } from "@prisma/client";

type ClientWithIntakes = Client & { intakes?: BusinessIntake[] };

function latestIntake(client: ClientWithIntakes) {
  return client.intakes?.[0];
}

export function generateStrategy(client: ClientWithIntakes, notes = "") {
  const intake = latestIntake(client);
  return {
    positioning: `${client.name} should be positioned as the most practical, trustworthy choice for ${client.audience}.`,
    audience: client.audience,
    goals: client.goals.split(",").map((goal) => goal.trim()).filter(Boolean),
    channels: client.channels,
    pillars: [
      `Proof and outcomes in ${client.industry}`,
      "Founder or creator expertise",
      "Educational buying guidance",
      "Customer stories and transformations",
      "Offer-led conversion content"
    ],
    tone: client.tone,
    offer: intake?.offer || "Primary offer to be refined during intake",
    differentiator: intake?.differentiator || "Clear, measurable customer value",
    kpis: ["Profile visits", "Lead form starts", "Discovery calls", "Saves and shares", "Conversion rate"],
    notes
  };
}

export function generateCalendar(client: ClientWithIntakes) {
  const pillars = generateStrategy(client).pillars;
  return Array.from({ length: 30 }, (_, index) => {
    const day = index + 1;
    const pillar = pillars[index % pillars.length];
    return {
      day,
      channel: client.channels[index % client.channels.length],
      theme: pillar,
      format: ["Carousel", "Short reel", "Founder post", "Story sequence", "Static graphic"][index % 5],
      hook: `${client.name} insight #${day}: what ${client.audience.split(" ")[0]} teams should know`,
      cta: ["Book a call", "Save this", "Comment 'PLAN'", "Download the checklist", "Share with your team"][index % 5]
    };
  });
}

export function generateCaption(client: ClientWithIntakes, notes = "") {
  return {
    hook: `Most ${client.audience} do not need more content. They need a sharper system.`,
    body: [
      `${client.name} helps customers in ${client.industry} turn scattered marketing into focused momentum.`,
      `Start with one audience, one offer, and one proof point. Then build every post around moving that buyer one step closer.`,
      notes || `Use this as a weekly reminder: clear beats clever when your audience is busy.`
    ],
    cta: "Want the plan? Send us a message and we will map the next 30 days.",
    hashtags: ["#MarketingStrategy", "#SmallBusinessMarketing", "#CreatorMarketing", "#StartupGrowth"]
  };
}

export function generateReelScript(client: ClientWithIntakes) {
  return {
    title: `${client.name}: 30-second proof-led reel`,
    scenes: [
      { time: "0-3s", visual: "Founder facing camera", voiceover: `If you serve ${client.audience}, stop posting random updates.` },
      { time: "4-10s", visual: "Show messy notes turning into a simple plan", voiceover: "A simple weekly system can outperform a pile of disconnected posts." },
      { time: "11-20s", visual: "Show three content pillars on screen", voiceover: `Use proof, education, and offer clarity to make ${client.industry} buyers trust you faster.` },
      { time: "21-30s", visual: "End card with booking link", voiceover: "Save this and message us if you want the 30-day version." }
    ],
    caption: generateCaption(client).hook
  };
}

export function generateImagePrompt(client: ClientWithIntakes) {
  return {
    prompt: `Premium editorial social media visual for ${client.name}, ${client.industry} brand, clean Apple-inspired composition, confident small business marketing mood, natural light, refined typography space, colors balanced between blue, teal, and warm coral, no text, high-end commercial realism`,
    negativePrompt: "clutter, distorted hands, unreadable text, low-resolution, over-saturated colors",
    usage: "Use as the base prompt for carousel covers, launch posts, and reel thumbnails."
  };
}

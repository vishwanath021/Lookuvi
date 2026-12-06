import { describe, expect, it } from "vitest";
import { BRIDAL_HAIR, BRIDAL_LOOKS, BRIDAL_MAKEUP, MEHENDI_CARDS, bridalFinishById, bridalHairById, bridalLipById, bridalLookById, bridalMakeupById, bridalStylesFor, cardsForStyle, defaultBridalStyle, looksForEvent, visibleStylePills } from "@/data/bridal";
import { readBridalGenerateFields } from "@/lib/bridal-request";
import { coverPoint, liveMakeupAllowed } from "@/lib/face/cover-point";
import { buildFalEditBody } from "@/lib/ai/fal-models";
import { buildBridalPrompt } from "@/lib/prompts";

describe("live makeup budget", () => {
  it("skips the face model on a phone under 3 GB and keeps it on a mid-range phone", () => {
    expect(liveMakeupAllowed(2)).toBe(false);
    expect(liveMakeupAllowed(4)).toBe(true);
    expect(liveMakeupAllowed(undefined)).toBe(true);
  });

  it("places a centred landmark in the middle of a tall object-cover frame", () => {
    const point = coverPoint(0.5, 0.5, { videoWidth: 1000, videoHeight: 1000, clientWidth: 100, clientHeight: 200 }, 100, 200);
    expect(point.x).toBeCloseTo(50);
    expect(point.y).toBeCloseTo(100);
  });
});

describe("bridal prompt shades", () => {
  it("tells the model which live mirror choices to paint on the real portrait", () => {
    const look = bridalLookById("telugu-muhurtham");
    const finish = bridalFinishById("matte");
    const lip = bridalLipById("berry");
    expect(look && finish && lip).toBeTruthy();
    if (!look || !finish || !lip) return;
    const prompt = buildBridalPrompt(look, finish, lip, { kajal: true, lashes: false, blush: true, brow: false });
    expect(prompt).toContain("kajal on");
    expect(prompt).toContain("lashes off");
    expect(prompt).toContain("blush on");
    expect(prompt).toContain("brow tint off");
    expect(prompt).toContain("Berry");
    expect(prompt).toContain("full look, not a camera filter");
    expect(prompt).not.toContain("Hairstyle to add");
    expect(prompt).toContain("exact face shape");
    expect(prompt).toContain("skin texture");
    expect(prompt).toContain("Do not slim, lift, smooth, or beautify");
    expect(prompt).toContain("sindoor");
    expect(prompt).toContain("nose pin");
    expect(prompt).toContain("Do not change the hair");
    expect(prompt).toContain("Tied hair stays tied");
    expect(prompt).toContain("Waves stay waves");
    expect(prompt).not.toMatch(/sleek low bun|open waves|textured side bun/i);
  });

  it("adds a chosen hairstyle and makeup note without trusting a raw id", () => {
    const look = bridalLookById("gadwal-telangana");
    const makeup = bridalMakeupById("makeup-soft-rose");
    const hair = bridalHairById("hair-sleek-bun");
    expect(looksForEvent("wedding")[1]?.name).toBe("Telangana Gadwal Bride");
    expect(look && makeup && hair).toBeTruthy();
    if (!look || !makeup || !hair) return;
    const prompt = buildBridalPrompt(look, bridalFinishById(makeup.finishId), bridalLipById(makeup.lipId), {
      makeup: makeup.prompt,
      hair: hair.prompt,
      hairImage: true,
    });
    expect(prompt).toContain("sleek low bun");
    expect(prompt).toContain("matha patti");
    expect(prompt).toContain("hairstyle reference only");
    expect(prompt).toContain("Match the hairstyle silhouette");
    expect(prompt).toContain("exact face shape");
    expect(prompt).toContain("sindoor");
    expect(prompt).not.toMatch(/jasmine|marigold|poola|rose braid/i);
    expect(prompt).toContain("nude-rose lip");
    expect(prompt).toContain("dewy skin");
    expect(prompt).toContain("Lip colour: Nude-Rose");
    expect(makeup.prompt).not.toMatch(/round red bindi|maroon matte|nose ring|temple jewellery/i);
    expect(bridalHairById("not-a-style")).toBeNull();
    expect(bridalMakeupById("not-a-card")).toBeNull();
    expect(BRIDAL_HAIR).toHaveLength(8);
    expect(BRIDAL_HAIR.every((item) => item.image === true)).toBe(true);
    expect(BRIDAL_HAIR.map((item) => item.id)).toEqual([
      "hair-south-indian-braid",
      "hair-low-bun-flowers",
      "hair-messy-side-braid",
      "hair-open-waves",
      "hair-half-up-half-down",
      "hair-sleek-bun",
      "hair-juda-accessories",
      "hair-front-puff-braid",
    ]);
    expect(BRIDAL_MAKEUP.every((item) => item.image === false && item.style === "trending")).toBe(true);
    expect(BRIDAL_MAKEUP.map((item) => item.name)).toEqual(["Soft rose", "Nude glow", "Soft red", "Rose shimmer"]);
    expect([...BRIDAL_LOOKS, ...BRIDAL_HAIR, ...MEHENDI_CARDS].every((item) => item.image)).toBe(true);
  });

  it("keeps outfit photos in Temple and hides a category row that has only one chip", () => {
    for (const item of [...BRIDAL_LOOKS, ...BRIDAL_HAIR, ...MEHENDI_CARDS]) {
      expect(item.style).toBe("temple");
    }
    expect(bridalStylesFor(BRIDAL_LOOKS).map((style) => style.label)).toEqual(["Temple & Traditional"]);
    expect(visibleStylePills(bridalStylesFor(BRIDAL_LOOKS))).toEqual([]);
    expect(visibleStylePills(bridalStylesFor(BRIDAL_MAKEUP))).toEqual([]);
    expect(visibleStylePills(bridalStylesFor(BRIDAL_HAIR))).toEqual([]);
    expect(visibleStylePills([{ id: "a" }, { id: "b" }])).toHaveLength(2);
    expect(defaultBridalStyle(BRIDAL_MAKEUP)).toBe("trending");
    expect(cardsForStyle(BRIDAL_MAKEUP, "trending").map((item) => item.id)).toEqual(BRIDAL_MAKEUP.map((item) => item.id));
    expect(cardsForStyle(BRIDAL_LOOKS, "trending").map((look) => look.id)).toEqual(BRIDAL_LOOKS.map((look) => look.id));
    expect(cardsForStyle(BRIDAL_HAIR, "temple")).toHaveLength(8);
  });

  it("does not send edit strength or guidance, because flux-3 has neither", () => {
    const body = buildFalEditBody("blackforestlabs/flux-3/edit-image", {
      prompt: "keep the exact face",
      selfieUrl: "https://example.test/selfie.jpg",
      referenceUrl: "https://example.test/look.jpg",
      size: "1024x1536",
      width: 768,
      height: 1024,
    });
    expect(body).toBeTruthy();
    expect(body && "strength" in body).toBe(false);
    expect(body && "guidance" in body).toBe(false);
    expect(body && "guidance_scale" in body).toBe(false);
    expect(Object.keys(body ?? {}).sort()).toEqual(["aspect_ratio", "image_urls", "prompt", "resolution"]);
    expect(body?.resolution).toBe("1k");
  });

  it("drops an oversized hair id instead of copying it into the prompt", () => {
    const form = new FormData();
    form.set("hair", "x".repeat(200));
    form.set("makeup", "makeup-classic-red");
    form.set("kajal", "yes");
    const fields = readBridalGenerateFields(form);
    expect(fields.hair).toBeUndefined();
    expect(fields.makeup).toBe("makeup-classic-red");
    expect(fields.kajal).toBeUndefined();
  });
});

describe("bridal hair catalogue photos", () => {
  it("ships a public/bridal webp for every hair card and prefers hair as the generate reference", async () => {
    const { existsSync } = await import("node:fs");
    const path = await import("node:path");
    const { bridalThumbPublicPath } = await import("@/lib/bridal-reference");
    for (const item of BRIDAL_HAIR) {
      expect(item.image).toBe(true);
      expect(bridalThumbPublicPath(item.id)).toBe(`/bridal/${item.id}.webp`);
      expect(existsSync(path.join(process.cwd(), "public", "bridal", `${item.id}.webp`))).toBe(true);
    }
    const look = bridalLookById("telugu-muhurtham");
    const hair = bridalHairById("hair-open-waves");
    expect(look && hair).toBeTruthy();
    if (!look || !hair) return;
    const withPhoto = buildBridalPrompt(look, bridalFinishById("hd"), bridalLipById("red"), {
      hair: hair.prompt,
      hairImage: true,
    });
    expect(withPhoto).toContain("bridal hairstyle reference only");
    expect(withPhoto).toContain("written look description");
    expect(withPhoto).not.toContain("Copy the clothing from image 2 because this look is an outfit");
    const textOnly = buildBridalPrompt(look, bridalFinishById("hd"), bridalLipById("red"), {
      hair: hair.prompt,
      hairImage: false,
    });
    expect(textOnly).toContain("The hairstyle comes from the written instruction");
  });
});

describe("Telugu wedding looks with a back photo", () => {
  const added = [
    "kanjivaram-red-gold",
    "pelli-poola-jada",
    "mangalagiri-maroon",
    "pochampally-ikat-bride",
    "dharmavaram-gold-bun",
    "venkatagiri-ivory",
    "kalyanam-yellow-green",
    "royal-purple-pattu",
  ];

  it("keeps the original three first and appends the eight new looks", () => {
    const wedding = looksForEvent("wedding");
    expect(wedding).toHaveLength(11);
    expect(wedding.slice(0, 3).map((look) => look.name)).toEqual(["Telugu Muhurtham Classic", "Telangana Gadwal Bride", "Andhra Uppada Bride"]);
    expect(wedding.slice(3).map((look) => look.id)).toEqual(added);
  });

  it("resolves each new look as a Temple outfit with a back photo", () => {
    for (const id of added) {
      const look = bridalLookById(id);
      expect(look).toMatchObject({ region: "Telugu", style: "temple", image: true, outfit: true, backImage: true, events: ["wedding"] });
    }
    expect(bridalStylesFor(BRIDAL_LOOKS).map((style) => style.label)).toEqual(["Temple & Traditional"]);
  });

  it("leaves every other look without a back photo", () => {
    const others = BRIDAL_LOOKS.filter((look) => !added.includes(look.id));
    expect(others).toHaveLength(11);
    expect(others.every((look) => !look.backImage)).toBe(true);
  });
});

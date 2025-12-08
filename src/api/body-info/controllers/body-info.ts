/**
 * body-info controller
 */
console.log("WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW");
import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::body-info.body-info",
  ({ strapi }) => ({
    async create(ctx) {
      const { data } = ctx.request.body;

      // Average RGB calculation
      const f = data.foreheadColor;
      const c = data.cheekColor;
      const ch = data.chinColor;

      if (f && c && ch) {
        data.averageSkinColor = {
          r: Math.round(c.r * 0.5 + f.r * 0.25 + ch.r * 0.25),
          g: Math.round(c.g * 0.5 + f.g * 0.25 + ch.g * 0.25),
          b: Math.round(c.b * 0.5 + f.b * 0.25 + ch.b * 0.25),
        };
         const diff = data.averageSkinColor.r - data.averageSkinColor.b;
      if (diff > 20) data.skinTone = "Warm";
      else if (diff < -15) data.skinTone = "Cool";
      else data.skinTone = "Neutral";
      // ---------- Lightness ----------
      const R = data.averageSkinColor.r;
      const B = data.averageSkinColor.b;
      const lightnessValue = ((R + B) / 510) * 100;

      if (lightnessValue >= 86) data.lightness = "veryFair";
      else if (lightnessValue < 85 && lightnessValue >= 78) {
        data.lightness = "Fair";
      } else if (lightnessValue < 77 && lightnessValue >= 70) {
        data.lightness = "Light";
      } else if (lightnessValue < 69 && lightnessValue >= 62) {
        data.lightness = "light-medium";
      } else if (lightnessValue < 61 && lightnessValue >= 56) {
        data.lightness = "medium";
      } else if (lightnessValue < 55 && lightnessValue >= 51) {
        data.lightness = "medium-tan";
      } else if (lightnessValue < 50 && lightnessValue >= 46) {
        data.lightness = "tan";
      } else if (lightnessValue < 45 && lightnessValue >= 41) {
        data.lightness = "deep";
      } else if (lightnessValue < 40 && lightnessValue >= 35) {
        data.lightness = "veryDeep";
      } else {
        data.lightness = "extremlyDeep";
      }
      }
     
      // Use entityService to create record
      const result = await strapi.entityService.create(
        "api::body-info.body-info",
        { data }
      );

      return { data: result };
    },

    async update(ctx) {
      const { id } = ctx.params;
      const { data } = ctx.request.body;

      // Recalculate average if colors are updated
      const f = data.foreheadColor;
      const c = data.cheekColor;
      const ch = data.chinColor;

      if (f && c && ch) {
        data.averageSkinColor = {
          r: Math.round(c.r * 0.5 + f.r * 0.25 + ch.r * 0.25),
          g: Math.round(c.g * 0.5 + f.g * 0.25 + ch.g * 0.25),
          b: Math.round(c.b * 0.5 + f.b * 0.25 + ch.b * 0.25),
        };
        const diff = data.averageSkinColor.r - data.averageSkinColor.b;
      if (diff > 20) data.skinTone = "Warm";
      else if (diff < -15) data.skinTone = "Cool";
      else data.skinTone = "Neutral";
      // ---------- Lightness ----------

      const R = data.averageSkinColor.r;
      const B = data.averageSkinColor.b;
      const lightnessValue = ((R + B) / 510) * 100;

      if (lightnessValue >= 86) data.lightness = "veryFair";
      else if (lightnessValue < 85 && lightnessValue >= 78) {
        data.lightness = "Fair";
      } else if (lightnessValue < 77 && lightnessValue >= 70) {
        data.lightness = "Light";
      } else if (lightnessValue < 69 && lightnessValue >= 62) {
        data.lightness = "light-medium";
      } else if (lightnessValue < 61 && lightnessValue >= 56) {
        data.lightness = "medium";
      } else if (lightnessValue < 55 && lightnessValue >= 51) {
        data.lightness = "medium-tan";
      } else if (lightnessValue < 50 && lightnessValue >= 46) {
        data.lightness = "tan";
      } else if (lightnessValue < 45 && lightnessValue >= 41) {
        data.lightness = "deep";
      } else if (lightnessValue < 40 && lightnessValue >= 35) {
        data.lightness = "veryDeep";
      } else {
        data.lightness = "extremlyDeep";
      }
      }
      

      const result = await strapi.entityService.update(
        "api::body-info.body-info",
        id,
        { data }
      );

      return { data: result };
    },
  })
);

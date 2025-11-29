/**
 * body-info controller
 */
console.log("WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW")
import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::body-info.body-info', ({ strapi }) => ({

  async create(ctx) {
    const { data } = ctx.request.body;

    // Average RGB calculation
    const f = data.foreheadColor;
    const c = data.cheekColor;
    const ch = data.chinColor;

    if (f && c && ch) {
      data.averageSkinColor = {
        r: Math.round((c.r * 0.5) + (f.r * 0.25) + (ch.r * 0.25)),
        g: Math.round((c.g * 0.5) + (f.g * 0.25) + (ch.g * 0.25)),
        b: Math.round((c.b * 0.5) + (f.b * 0.25) + (ch.b * 0.25)),
      };
    }

    // Use entityService to create record
    const result = await strapi.entityService.create("api::body-info.body-info", { data });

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
        r: Math.round((c.r * 0.5) + (f.r * 0.25) + (ch.r * 0.25)),
        g: Math.round((c.g * 0.5) + (f.g * 0.25) + (ch.g * 0.25)),
        b: Math.round((c.b * 0.5) + (f.b * 0.25) + (ch.b * 0.25)),
      };
    }

    const result = await strapi.entityService.update("api::body-info.body-info", id, { data });

    return { data: result };
  }

}));

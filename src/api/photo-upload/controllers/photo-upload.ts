import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::photo-upload.photo-upload', ({ strapi }) => ({
  
  async find(ctx) {
    ctx.query = {
      ...ctx.query,
      populate: {
        photo: true,
        adjustedPhoto: true,
        user: true,
      }
    };

    return super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query = {
      ...ctx.query,
      populate: {
        photo: true,
        adjustedPhoto: true,
        user: true,
      }
    };

    return super.findOne(ctx);
  }

}));

export default {
  async getSummary(ctx) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized("Not authenticated");

    const [bodyInfo] = await strapi.entityService.findMany("api::body-info.body-info", {
      filters: { user: user.id },
      populate: "*"
    });

    const [conditions] = await strapi.entityService.findMany("api::body-condition.body-condition", {
      filters: { user: user.id }
    });

    const [styles] = await strapi.entityService.findMany("api::style-selection.style-selection", {
      filters: { user: user.id }
    });

    const [preferences] = await strapi.entityService.findMany("api::preference-answer.preference-answer", {
      filters: { user: user.id }
    });

    const [photo] = await strapi.entityService.findMany("api::photo-upload.photo-upload", {
      filters: { user: user.id },
      populate: { photo: true, adjustedPhoto: true }
    });

    return {
      bodyInfo,
      conditions,
      styles,
      preferences,
      photo
    };
  }
};

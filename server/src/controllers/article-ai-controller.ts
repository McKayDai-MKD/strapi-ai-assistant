import type { Core } from '@strapi/strapi';
import type { Context as KoaContext } from 'koa';
import { yup, validateYupSchema } from '@strapi/utils';

// 定义验证规则 (保持不变)
const generationSchema = yup.object({
  agentDocumentId: yup.string().required('Agent ID is required'),
  articleCount: yup.number()
    .min(1, 'Minimum 1 article')
    .max(5, 'Maximum 10 articles')
    .integer('Must be whole number')
    .required(),
  tip: yup.string().optional(),
});

const processingSchema = yup.object({
  articleDocumentId: yup.string().required('Article ID is required'),
  tip: yup.string().optional(),
});

// ✅ 最终控制器实现 (Strapi 5.0.5+ 标准)
export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async invoke_article_generation(ctx: KoaContext) {
    const validatedData = await generationSchema.validate(ctx.request.body, {
      abortEarly: false
    });

    try {
      const result = await strapi
        .service('plugin::mckay-ai.article-ai')
        .generateArticles(validatedData);

      return { data: result };
    } catch (err) {
      strapi.log.error('Generation failed', err);
      ctx.throw(500, 'AI service error');
    }
  },

  async invoke_article_illustration(ctx: KoaContext) {

    const validatedData = await processingSchema.validate(ctx.request.body, {
      abortEarly: false
    });

    try {
      const result = await strapi
        .service('plugin::mckay-ai.article-ai')
        .generateIllustration(validatedData);

      return { data: result };
    } catch (err) {
      ctx.throw(422, 'Image generation error');
    }
  },

  async invoke_article_polish(ctx: KoaContext) {
    const validatedData = await processingSchema.validate(ctx.request.body, {
      abortEarly: false
    });

    try {
      const result = await strapi
        .service('plugin::mckay-ai.article-ai')
        .polishArticle(validatedData);

      return { data: result };
    } catch (err) {
      ctx.throw(400, 'Text polishing error');
    }
  },
});

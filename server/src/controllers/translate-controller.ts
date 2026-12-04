import type { Core } from '@strapi/strapi';
import type { Context as KoaContext } from 'koa';
import { yup, validateYupSchema } from '@strapi/utils';

// 定义验证规则 (保持不变)
const invokeTranslateSchema = yup.object({
  selectedCollections: yup.array()
    .of(yup.object().shape({
      DisplayName: yup.string().required('Displayed name missing'),
      UID: yup.string().required('Content Type UID required'),
    }))
    .required('At least one collection is required')
    .min(1, 'At least one collection must be selected'),

  sourceLanguage: yup.string()
    .required('Source Language is required'),

  targetLanguage: yup.string()
    .required('Target Language is required'),
});


const invokeSingleDocumentTranslateSchema = yup.object({
  collectionUID: yup.string()
    .required('collection UID is required'),

  documentId: yup.string(),
    // .required('documentId is required'),

  sourceLanguage: yup.string()
    .required('Source Language is required'),

  targetLanguage: yup.string()
    .required('Target Language is required'),
});

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async invoke_translate(ctx: KoaContext) {
    const validatedData = await invokeTranslateSchema.validate(ctx.request.body, {
      abortEarly: false
    });

    try {
      const result = await strapi.service('plugin::mckay-ai.translate-service').invoke_translate(validatedData);
      return { data: result };
    } catch (err) {
      strapi.log.error('Generation failed', err);
      ctx.throw(500, 'AI service error');
    }
  },

  async invoke_translate_single_document(ctx: KoaContext) {
    const validatedData = await invokeSingleDocumentTranslateSchema.validate(ctx.request.body, {
      abortEarly: false
    });

    try {
      const result = await strapi.service('plugin::mckay-ai.translate-service').invoke_translate_single_document(validatedData);
      return { data: result };
    } catch (err) {
      strapi.log.error('Generation failed', err);
      ctx.throw(500, 'AI service error');
    }
  },
});

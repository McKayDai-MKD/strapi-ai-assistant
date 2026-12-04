import type { Core } from '@strapi/strapi';
import type { Context as KoaContext } from 'koa';
import * as console from "node:console";


export default ({ strapi }: { strapi: Core.Strapi }) => ({

  async getOne(ctx: KoaContext) {

    try {
      // 使用Document Service API查询单条记录
      const document = await strapi.documents('plugin::mckay-ai.translate-setting').findFirst({
        populate: "*"
      });

      return {
        data: document
      };
    } catch (error) {
      ctx.throw(404, '记录未找到');
    }
  },
});

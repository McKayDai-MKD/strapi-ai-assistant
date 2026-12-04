import type { Core } from '@strapi/strapi';
import type { Context as KoaContext } from 'koa';
import * as console from "node:console";


export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async list(ctx: KoaContext) {
    // 解析请求参数（适应前端使用的查询参数格式：pagination[page]等）
    const { query } = ctx;

    // 构建查询选项
    const options = {};

    // 处理分页 - 适应前端的pagination[page]格式
    const pagination = (query as any).pagination;
    if (pagination?.page || pagination?.pageSize) {
      options['pagination'] = {
        start: parseInt((query.pagination as any).page as string, 10)-1 || 0,
        limit: parseInt((query.pagination as any).pageSize as string, 10) || 10,
        withCount: true
      };
    }

    // 处理排序 - 适应前端的sort[0]=createdAt:desc格式
    if (query.sort && Array.isArray(query.sort)) {
      options['sort'] = query.sort.map((sortStr: string) => {
        const [field, order] = sortStr.split(':');
        return { [field]: order || 'asc' };
      });
    }

    // 处理过滤条件
    if (query.filters) {
      options['filters'] = query.filters;
    }

    // 查询数据
    const documents = await strapi.documents('plugin::mckay-ai.workflow-config').findMany(options);
    const count = await strapi.documents('plugin::mckay-ai.workflow-config').count(options['filters']);

    // 返回符合Strapi标准格式的响应
    return {
      results: documents,
      pagination: {
        total: count
      }
    };
  },

  async getOne(ctx: KoaContext) {
    const { documentId } = ctx.query;

    console.log("documentId");
    console.log(documentId);

    try {
      // 使用Document Service API查询单条记录
      const document = await strapi.documents('plugin::mckay-ai.workflow-config').findOne({
        documentId: documentId as string,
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

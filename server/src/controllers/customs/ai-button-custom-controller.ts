import type { Core } from '@strapi/strapi';
import type { Context as KoaContext } from 'koa';
import console from "node:console";


export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async getListViewButtons(ctx: KoaContext) {
    const buttons = await strapi.documents('plugin::mckay-ai.ai-button').findMany({
      populate: {
        WorkflowConfig: true,
        BusinessConfig: true
      },
      filters: {
        Position: 'list-view'
      }
    });

    return { data: buttons };
  },
  async getEditViewButtons(ctx: KoaContext) {
    const buttons = await strapi.documents('plugin::mckay-ai.ai-button').findMany({
      populate: {
        WorkflowConfig: true,
        BusinessConfig: true
      },
      filters: {
        Position: 'edit-view'
      }
    });

    return { data: buttons };
  },



  async list(ctx: KoaContext) {
    // 解析请求参数（适应前端使用的查询参数格式：pagination[page]等）
    const { query } = ctx;

    // 构建查询选项
    const options = {};

    // 处理分页 - 适应前端的pagination[page]格式
    const pagination = (query as any).pagination;
    if (pagination?.page || pagination?.pageSize) {

      const pageIndex = parseInt((query.pagination as any).page as string, 10) - 1 || 0;
      const pageSize = parseInt((query.pagination as any).pageSize as string, 10) || 10;
      const start=pageIndex*pageSize;

      options['start'] =start;
      options['limit'] =pageSize;
    }

    // 处理排序 - 适应前端的sort[0]=createdAt:desc格式
    options['sort']="createdAt:desc";

    options['populate'] = {
      WorkflowConfig: true,
      BusinessConfig: true
    };

    console.log('options', options);

    // 查询数据
    const documents = await strapi.documents('plugin::mckay-ai.ai-button').findMany(options);
    const count = await strapi.documents('plugin::mckay-ai.ai-button').count({});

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
      const document = await strapi.documents('plugin::mckay-ai.ai-button').findOne({
        documentId: documentId as string,
        populate: "*"
      });

      return {
        data: document
      };
    } catch (error) {
      ctx.throw(404, 'ai-button记录未找到');
    }
  },

  async create(ctx: KoaContext) {
    const { body } = ctx.request;
    // 确保数据中包含 data 属性（如 Strapi Admin 提交的数据结构）
    const { data } = body;
    console.log("data", data);
    if (!data) {
      ctx.throw(400, '请求体中未找到 data 对象');
    }
    try {
      // 使用 Strapi 的 documents API 创建文档
      const createdDoc = await strapi.documents('plugin::mckay-ai.ai-button').create({ data });
      ctx.status = 201; // Created
      ctx.body = {
        data: createdDoc
      };
    } catch (error) {
      console.error('创建文档失败:', error);
      ctx.throw(500, '服务器错误');
    }
  },
  async update(ctx: KoaContext) {
    const { documentId } = ctx.query;
    const { body } = ctx.request;

    console.log("body", body);

    if (!documentId) {
      ctx.throw(400, '缺少 documentId 参数');
    }
    const { data } = body;
    console.log("data", data);

    if (!data) {
      ctx.throw(400, '请求体中未找到 data 对象');
    }
    try {
      // 使用 Strapi 的 documents API 更新文档
      const updatedDoc = await strapi.documents('plugin::mckay-ai.ai-button').update({
        documentId: documentId as string,
        data
      });
      ctx.body = {
        data: updatedDoc
      };
    } catch (error) {
      if (error.message.includes('Document not found')) {
        ctx.throw(404, '文档不存在');
      } else {
        console.error('更新文档失败:', error);
        ctx.throw(500, '服务器错误');
      }
    }
  },

  async delete(ctx: KoaContext) {
    const { documentId } = ctx.query;

    console.log("documentId");
    console.log(documentId);

    try {
      // 使用Document Service API查询单条记录
      const document = await strapi.documents('plugin::mckay-ai.ai-button').delete({
        documentId: documentId as string
      });

      return {
        data: document
      };
    } catch (error) {
      ctx.throw(404, 'ai-button记录未找到');
    }
  },
});

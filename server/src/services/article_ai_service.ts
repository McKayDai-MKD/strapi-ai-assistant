import type { Core } from '@strapi/strapi';

// 定义执行类型枚举 (TypeScript 枚举 + Symbol 保证类型安全)
enum EXECUTE_TYPE {
  GENERATION = 'ARTICLE_GENERATION',
  ILLUSTRATION = 'ARTICLE_ILLUSTRATION',
  POLISH = 'ARTICLE_POLISH',
}

// ✅ 最佳实践：使用 Document Service API 创建日志
const logExecution = async (
  strapi: Core.Strapi,
  type: EXECUTE_TYPE,
  data: Record<string, any>
) => {
  return await strapi.documents('plugin::mckay-ai.execute-log').create({
    data: {
      execute_type: type,
      execute_status: 'pending', // 固定状态
      parameters: JSON.stringify(data), // 必须转换为 JSON 字符串（Strapi 5 JSON 字段要求）
    },
  });
};

const lookupAgent= async (strapi: Core.Strapi, agentDocumentId: string) => {
  const agentInfo = await strapi.documents('api::ai-define.ai-define').findOne({documentId: agentDocumentId});
  return agentInfo.Title;
};

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async generateArticles(data: Record<string, any>) {

    data.loopCount = data.articleCount;
    data.extraTip = data.tip;
    data.agent = await lookupAgent(strapi, data.agentDocumentId);

    const log = await logExecution(strapi, EXECUTE_TYPE.GENERATION, data);
    strapi.log.info(`Inserted generation task [${log.documentId}]`);
    return { success: true, logId: log.documentId };
  },

  async generateIllustration(data: Record<string, any>) {

    data.extraTip = data.tip;

    const log = await logExecution(strapi, EXECUTE_TYPE.ILLUSTRATION, data);
    strapi.log.info(`Inserted illustration task [${log.documentId}]`);
    return { success: true, logId: log.documentId };
  },

  async polishArticle(data: Record<string, any>) {

    data.extraTip = data.tip;

    const log = await logExecution(strapi, EXECUTE_TYPE.POLISH, data);
    strapi.log.info(`Inserted polish task [${log.documentId}]`);
    return { success: true, logId: log.documentId };
  },

});

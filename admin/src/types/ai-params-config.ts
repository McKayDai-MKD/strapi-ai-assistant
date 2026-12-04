// AI业务参数配置类型定义（Strapi v5格式）
export interface AIParamsConfig {
  id: string;
  Title: string;
  GenerateArticlePrompt: string;
  SuggestionPrompt: string;
  createdAt: string;
  updatedAt?: string;
  publishedAt?: string;
}

export interface AIParamsConfigResponse {
  data: AIParamsConfig[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface AIParamsConfigDetailResponse {
  data: AIParamsConfig;
}
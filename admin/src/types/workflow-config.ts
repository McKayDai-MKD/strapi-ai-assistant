// 工作流参数配置类型定义（Strapi v5格式）
export interface WorkflowArgument {
  key: string;
  value: string;
}

export interface WorkflowConfig {
  id: string;
  workflow_id: string;
  workflow_type: 'DIFY-WORKFLOW' | 'N8N-WORKFLOW(MANUALLY)' | 'N8N-WORKFLOW(FORM)';
  dify_base_url: string;
  dify_token: string;
  needed_arguments?: WorkflowArgument[];
  description?: string;
  createdAt: string;
  updatedAt?: string;
  publishedAt?: string;
}

export interface WorkflowConfigResponse {
  data: WorkflowConfig[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface WorkflowConfigDetailResponse {
  data: WorkflowConfig;
}

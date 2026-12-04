// execute-log 类型定义
export interface ExecuteLog {
  id: string;
  attributes: {
    execute_type: string;
    execute_status: string;
    parameters?: any;
    running_workflow_latest_info?: any;
    createdAt: string;
    updatedAt?: string;
    publishedAt?: string;
  };
}

export interface ExecuteLogResponse {
  data: ExecuteLog[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface ExecuteLogDetailResponse {
  data: ExecuteLog;
}
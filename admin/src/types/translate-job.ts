// 翻译任务类型定义（Strapi v5格式）
export interface TranslateJob {
  id: string;
  FromLanguage: string;
  ToLanguage: string;
  CollectionKind: string;
  CollectionUID: string;
  JobStatus: string;
  SourceCollectionDocumentID: string;
  NewCreatedCollectionDocumentID?: string;
  Meta?: any;
  createdAt: string;
  updatedAt?: string;
  publishedAt?: string;
}

export interface TranslateJobResponse {
  data: TranslateJob[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface TranslateJobDetailResponse {
  data: TranslateJob;
}
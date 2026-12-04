// 翻译设置类型定义（Strapi v5格式）

// 属性定义
export interface Property {
  PropertyName: string;
}

// 连接属性定义
export interface ConnectProperty {
  ConnectToUID: string;
  PropertyNameType: 'SingleObject' | 'MultipleObjects';
  Property: Property;
}

// 集合定义
export interface CollectionDefine {
  DisplayName: string;
  UID: string;
  ForceDoNotTranslateProperties?: Property[];
  ConnectableProperties?: ConnectProperty[];
  TranslateProperties?: Property[];
  QueryParameters?: string;
}

// 翻译设置主类型
export interface TranslationSettings {
  id: string;
  Title?: string;
  CollectionDefines?: CollectionDefine[];
  GlobalForceDontTranslateProperties?: Property[];
  createdAt: string;
  updatedAt?: string;
  publishedAt?: string;
}

export interface TranslationSettingsResponse {
  data: TranslationSettings;
}
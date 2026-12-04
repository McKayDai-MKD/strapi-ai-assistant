/**
 * translate-setting service
 */

import { Core } from '@strapi/strapi';

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async invoke_translate(translateCommand) {
    console.log(translateCommand);

    for (const collectionInfo of translateCommand.selectedCollections) {
      // 获取指定 UID 的内容类型元数据（字段类型）
      const contentType = strapi.contentTypes[collectionInfo.UID];
      if (!contentType) {
        throw new Error(`Content type ${collectionInfo.UID} not found`);
      }

      console.log(contentType);

      // 使用Document Service API获取符合query的documents
      const entries = await strapi.documents(collectionInfo.UID).findMany();
      const documents = entries.map(entry => entry.documentId);

      // 构建meta对象并过滤null/undefined字段
      const meta = {
        QueryParameters: collectionInfo.QueryParameters,
        ForceDoNotTranslateProperties: collectionInfo.ForceDoNotTranslateProperties || [],
        ConnectableProperties: collectionInfo.ConnectableProperties || [],
        TranslateProperties: collectionInfo.TranslateProperties || [],
      };

      // 获取内容类型kind作为集合类型
      const collectionKind = contentType.kind;

      // 批量创建翻译任务（建议添加分页批量处理优化）
      for (const docId of documents) {
        await strapi.documents('plugin::mckay-ai.translate-job').create({
          data: {
            FromLanguage: translateCommand.sourceLanguage,
            ToLanguage: translateCommand.targetLanguage,
            CollectionKind: collectionKind,
            CollectionUID: collectionInfo.UID,
            JobStatus: 'pending',
            SourceCollectionDocumentID: docId,
            Meta: meta,
            SingularName: contentType.info.singularName,
            PluralName: contentType.info.pluralName
          }
        });
      }
    }

    return { success: true };
  },

  async invoke_translate_single_document(translateCommand) {
    console.log(translateCommand);

    const contentType = strapi.contentTypes[translateCommand.collectionUID];
    if (!contentType) {
      throw new Error(`Content type ${translateCommand.collectionUID} not found`);
    }

    const collectionTranslateSetting=await strapi.documents('plugin::mckay-ai.translate-setting').findFirst({
      populate: ["CollectionDefines", "CollectionDefines.ForceDoNotTranslateProperties", "CollectionDefines.ConnectableProperties", "CollectionDefines.ConnectableProperties.Property", "CollectionDefines.TranslateProperties"]
    });

    console.log("collectionTranslateSetting", collectionTranslateSetting);
    
    let foundTranslateSetting=false;
    let foundedTranslateSetting=null;
    for(const record of collectionTranslateSetting.CollectionDefines)
    {
      if(record.UID===translateCommand.collectionUID)
      {
        foundTranslateSetting=true;
        foundedTranslateSetting=record;
        break;
      }
    }

    // 构建meta对象并过滤null/undefined字段
    const meta = {
      QueryParameters: foundedTranslateSetting.QueryParameters,
      ForceDoNotTranslateProperties: foundedTranslateSetting.ForceDoNotTranslateProperties || [],
      ConnectableProperties: foundedTranslateSetting.ConnectableProperties || [],
      TranslateProperties: foundedTranslateSetting.TranslateProperties || [],
    };

    await strapi.documents('plugin::mckay-ai.translate-job').create({
      data: {
        FromLanguage: translateCommand.sourceLanguage,
        ToLanguage: translateCommand.targetLanguage,
        CollectionKind: contentType.kind,
        CollectionUID: translateCommand.collectionUID,
        JobStatus: 'pending',
        SourceCollectionDocumentID: translateCommand.documentId,
        Meta: meta,
        SingularName: contentType.info.singularName,
        PluralName: contentType.info.pluralName
      }
    });

    return { success: true };
  },
});

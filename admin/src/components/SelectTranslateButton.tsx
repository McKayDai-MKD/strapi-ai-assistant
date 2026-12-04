import {
  Button,
  Box,
  Dialog,
  Field,
  MultiSelect,
  MultiSelectOption,
  SingleSelect,
  SingleSelectOption,
} from '@strapi/design-system';
import { useIntl } from 'react-intl';
import { unstable_useContentManagerContext as useContentManagerContext, unstable_useDocument as useDocument, useFetchClient, useNotification } from '@strapi/strapi/admin';
import React, { useState, useEffect } from 'react';

interface Locale {
  id: number;
  code: string;
  name: string;
}

interface CollectionDefine{
  id: number;
  DisplayName: string;
}

interface TranslateSetting {
  CollectionDefines: CollectionDefine[]
}

// interface CollectionDefine {
//   id: number;
//   UID: string;
//   DisplayName: string;
// }
export const SelectTranslateButton = () => {
  const { get } = useFetchClient();
  const { id, slug } = useContentManagerContext();
  // const { refetch } = useDocument({
  //   model: slug,
  //   documentId: id,
  //   params: { populate: '*' },
  //   collectionType: 'collection-types',
  // });
  // ✅ 状态管理 (v5 推荐模式)
  const [selectedCollections, setSelectedCollections] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState('');

  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState<string>('');
  const [errors, setErrors] = useState<{ collectionError?: string; languageError?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [locales, setLocales] = useState<Locale[]>([]); // 存储语言列表
  const [isLoadingLocales, setIsLoadingLocales] = useState(false); // 加载状态
  const [fetchLocalesError, setFetchLocalesError] = useState(null); // 错误信息

  const fetchLocales = async () => {
    setIsLoadingLocales(true);
    setFetchLocalesError(null);

    try {
      const res = await get('/i18n/locales');
      console.log(res);

      const filteredLocales = res.data.filter((locale: Locale) => locale.code !== 'en');

      setLocales(filteredLocales);
    } catch (error) {
      console.error('Failed to fetch locales:', error);
      toggleNotification({
        type: 'danger',
        message: '无法加载语言列表，请稍后重试。',
      });
    } finally {
      setIsLoadingLocales(false);
    }
  };

  const [translateSetting, setTranslateSetting] = useState<TranslateSetting>({
    "CollectionDefines": []
  }); // 存储语言列表
  const [isLoadingTranslateSetting, setIsLoadingTranslateSetting] = useState(false); // 加载状态
  const [fetchTranslateSettingError, setFetchTranslateSettingError] = useState(null); // 错误信息

  const fetchTranslateSetting = async () => {
    setIsLoadingTranslateSetting(true);
    setFetchTranslateSettingError(null);

    try {
      const res = await get('/content-manager/single-types/plugin::mckay-ai.translate-setting');
      console.log(res);
      setTranslateSetting(res.data.data);
    } catch (error) {
      console.error('Failed to fetch translate-setting:', error);
      toggleNotification({
        type: 'danger',
        message: '无法加载collection列表，请稍后重试。',
      });
    } finally {
      setIsLoadingTranslateSetting(false);
    }
  };

  // ✅ 核心服务注入 (v5.2+ 官方方式)
  const { formatMessage } = useIntl();
  const { toggleNotification } = useNotification();
  const { post } = useFetchClient();
  // 仅匹配目标内容类型
  if(slug!=="plugin::mckay-ai.translate-setting"){
    return null;
  }

  useEffect(() => {
    fetchLocales();
    fetchTranslateSetting();
  }, [slug]);

  // 表单校验逻辑
  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (selectedCollections.length === 0) {
      newErrors.collectionError = '需至少选择1个collection';
    }
    if (!selectedLanguage) {
      newErrors.languageError = '必须选择目标语言';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  // 提交处理逻辑
  const handleSubmit = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!validateForm())
      return;

    setIsSubmitting(true);

    try {

      const  convertedSelectedCollections:any[]=[];
      for (const selected of selectedCollections) {
        try {
          const parsedCollection = JSON.parse(selected); // 解析单个 SELECTED 项
          if (parsedCollection && parsedCollection.UID) {
            convertedSelectedCollections.push(parsedCollection);
          }
        } catch (parseError) {
          console.warn("跳过无法解析的 collection 数据：", selected, parseError);
        }
      }


      const data = {
        selectedCollections: convertedSelectedCollections,
        sourceLanguage: "en",
        targetLanguage: selectedLanguage
      }
      console.log(data);

      await post('/mckay-ai/invoke-translate', {
        selectedCollections: convertedSelectedCollections,
        sourceLanguage: "en",
        targetLanguage: selectedLanguage
      });

      // ✅ 成功通知 (国际化支持)
      toggleNotification({
        type: 'success',
        message: formatMessage({
          id: 'ai-article-polish.success.message',
          defaultMessage: '任务提交成功！',
        }),
      });
      // 刷新当前文档视图
      // await refetch();
      setIsOpen(false); // 关闭对话框
    } catch (error) {
      console.error('Submission failed:', error);
      // ✅ 错误处理规范
      toggleNotification({
        type: 'danger',
        message: formatMessage({
          id: 'ai-article-polish.error.api',
          defaultMessage: error instanceof Error
            ? error.message
            : '任务提交失败，请重试',
        }),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger>
        <Button variant="primary" fullWidth={true}>Translate</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>翻译任务</Dialog.Header>
        <Dialog.Body>
          <Field.Root width="100%" error={errors.collectionError}>
            <Field.Label style={{ color: '#ff4444' }}>
              注意：所有的翻译基准语言都是基于 en 进行翻译！
            </Field.Label>
          </Field.Root>
          <Field.Root width="100%" error={errors.collectionError}>
            <Field.Label>请选择需要翻译的collection：</Field.Label>
            <MultiSelect
              value={selectedCollections}
              onChange={setSelectedCollections}
              placeholder="请选择需要翻译的collection..."
              withTags={true}
            >
              {isLoadingTranslateSetting ? (
                <MultiSelectOption value="">加载中...</MultiSelectOption>
              ) : fetchTranslateSettingError ? (
                <MultiSelectOption value="">获取Collection失败</MultiSelectOption>
              ) : translateSetting.CollectionDefines.map((CollectionDefine) => (
                <MultiSelectOption
                  key={CollectionDefine.id}
                  value={JSON.stringify(CollectionDefine)}
                >
                  {CollectionDefine.DisplayName}
                </MultiSelectOption>
              ))}
            </MultiSelect>
            <Field.Error />
            <Field.Hint />
          </Field.Root>
          <Field.Root width="100%" error={errors.languageError}>
            <Field.Label>请选择需要翻译过去的语言：</Field.Label>
            <SingleSelect
              value={selectedLanguage}
              onChange={setSelectedLanguage}
              placeholder="请选择目标语言"
            >
              {isLoadingLocales ? (
                <SingleSelectOption value="">加载中...</SingleSelectOption>
              ) : fetchLocalesError ? (
                <SingleSelectOption value="">获取语言失败</SingleSelectOption>
              ) : locales.map((locale) => (
                <SingleSelectOption
                  key={locale.id}
                  value={locale.code}  // 目标语言使用code作为value
                >
                  {locale.name}
                </SingleSelectOption>
              ))}
            </SingleSelect>
            <Field.Error />
            <Field.Hint />
          </Field.Root>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Cancel>
            <Button fullWidth variant="tertiary">
              取消
            </Button>
          </Dialog.Cancel>
          <Button fullWidth variant="success-light" type="submit" onClick={handleSubmit} loading={isSubmitting}
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
          >
            {formatMessage({
              id: 'ai-article-polish.button.submit',
              defaultMessage: '提交翻译任务',
            })}
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  );
};

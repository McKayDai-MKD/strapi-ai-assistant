import {
  Button, Dialog, Field, Textarea
} from '@strapi/design-system';
import { useIntl } from 'react-intl';

import { unstable_useContentManagerContext as useContentManagerContext, unstable_useDocument as useDocument, useFetchClient, useNotification } from '@strapi/strapi/admin';

import React, { useState, useEffect } from 'react';


export const InvokeAIWorkflowButton = () => {

  const { id, slug } = useContentManagerContext();
  const { refetch } = useDocument({
    model: slug,
    documentId: id,
    params: { populate: '*' },
    collectionType: 'collection-types',
  });
  // ✅ 状态管理 (v5 推荐模式)
  const [isOpen, setIsOpen] = useState(false);
  const [count, setCount] = useState<number>(1);
  const [prompt, setPrompt] = useState<string>('');
  const [errors, setErrors] = useState<{ count?: string; prompt?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ 核心服务注入 (v5.2+ 官方方式)
  const { formatMessage } = useIntl();
  const { toggleNotification } = useNotification();
  const { get, post } = useFetchClient();

  // 仅匹配目标内容类型
  if (slug !== 'api::ai-define.ai-define') {
    return null;
  }
  // 表单校验逻辑
  const validateForm = () => {
    const newErrors: typeof errors = {};

    // 数量校验 (1-10)
    if (count < 1 || count > 10 || !Number.isInteger(count)) {
      newErrors.count = formatMessage({
        id: 'ai-article-generation.error.count',
        defaultMessage: '数量必须为1-10的整数',
      });
    }
    // 提示词长度校验 (≤500字符)
    if (prompt && prompt.length > 150) {
      newErrors.prompt = formatMessage({
        id: 'ai-article-generation.error.prompt-length',
        defaultMessage: '提示信息不超过150字符',
      });
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  // 提交处理逻辑
  const handleSubmit = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const data = {
          documentId: id,
          contentType: slug,
          count,
          tip: prompt,
      }
      console.log(data);

      await post('/mckay-ai/invoke-article-generation', {
        agentDocumentId: id,
        articleCount: count,
        tip: prompt,
      });

      toggleNotification({
        type: 'success',
        message: formatMessage({
          id: 'ai-article-generation.success.message',
          defaultMessage: '任务提交成功！',
        }),
      });
      // 刷新当前文档视图
      await refetch();
      setIsOpen(false); // 关闭对话框
    } catch (error) {
      console.error('Submission failed:', error);
      // ✅ 错误处理规范
      toggleNotification({
        type: 'danger',
        message: formatMessage({
          id: 'ai-article-generation.error.api',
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
        <Button variant="primary" fullWidth={true}>生成文章</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>生成任务</Dialog.Header>
        <Dialog.Body>
          <Field.Root width="100%" error={errors.count} hint="min: 1, max: 10" name="count" required>
            <Field.Label>
              {formatMessage({
                id: 'ai-article-generation.field.count.label',
                defaultMessage: '生成数量',
              })}
            </Field.Label>
            <Field.Input type="number" min={1} max={10} step={1} value={count} onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
              const value = parseInt(e.target.value, 10);
              setCount(isNaN(value) ? 1 : value);
              if (errors.count) setErrors(prev => ({ ...prev, count: undefined }));
            }}/>
            <Field.Error />
            <Field.Hint />
          </Field.Root>
          <Field.Root width="100%" hint="可以输入定向文章提示信息(最多150字符)" name="tip" error={errors.prompt}>
            <Field.Label>
              {formatMessage({
                id: 'ai-article-generation.field.prompt.label',
                defaultMessage: '定向提示信息',
              })}
            </Field.Label>
            <Textarea value={prompt}
                      onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                        setPrompt(e.target.value);
                        if (errors.prompt) setErrors(prev => ({ ...prev, prompt: undefined }));
                      }}
                      placeholder={formatMessage({
                        id: 'ai-article-generation.field.prompt.placeholder',
                        defaultMessage: '例如：要求包含SEO关键词...',
                      })}
            />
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
              id: 'ai-article-generation.button.submit',
              defaultMessage: '提交生成任务',
            })}
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  );
};

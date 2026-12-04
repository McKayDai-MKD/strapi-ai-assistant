import {
  Button, Card,CardBody,Typography,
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

interface Job{
  id: number;
  JobStatus: string;
  CollectionUID: string;
  FromLanguage: string;
  ToLanguage: string;
  JobStatusMoreInfo: string;
  SourceCollectionDocumentID: string;
}

export const TranslationTaskPanel: React.FC = () => {
  const { id, slug } = useContentManagerContext();

  if(slug !== "plugin::mckay-ai.translate-setting"){
    return null;
  }

  const { get } = useFetchClient();
  const { toggleNotification } = useNotification();

  // 状态类型定义
  const statusConfig = {
    pending: { color: '#2c7be5', label: '排队中' },
    processing: { color: '#f5c542', label: '进行中' },
    completed: { color: '#2dce89', label: '已完成' },
    failed: { color: '#f5365c', label: '失败' }
  };

  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // 获取任务数据
  const fetchJobs = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await get(
        '/content-manager/collection-types/plugin::mckay-ai.translate-job?page=1&pageSize=100&sort=createdAt%3ADESC'
      );
      console.log(response);
      setJobs(response.data.results || []);
    } catch (err) {
      // @ts-ignore
      setError(err);
      toggleNotification({
        type: 'danger',
        message: '无法加载翻译任务，请检查网络连接或稍后重试',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // 初始化和定时刷新
  useEffect(() => {
    fetchJobs();

    // 创建定时器
    const intervalId = setInterval(() => {
      if (document.visibilityState === 'visible') { // 仅在页面可见时刷新
        fetchJobs();
      }
    }, 3000);

    // 清理定时器
    return () => clearInterval(intervalId);
  }, []);

  // 判断是否显示加载状态
  if (isLoading && !jobs.length) {
    return (
      <Card>
        <CardBody>Loading...</CardBody>
      </Card>
    );
  }

  return (
    <Card shadow="none" borderWidth="1px">
      <CardBody gap={1}>
        {error ? (
          <Typography color="danger">加载失败，请刷新重试</Typography>
        ) : (
          <ul style={{
            listStyle: 'none',
            padding: '1rem 0 1rem 0',
            margin: 0,
            maxHeight: '300px',
            overflowY: 'auto',
            width: '100%',
          }}>
            {jobs.map((job, index) => {
              // 获取当前状态配置
              // @ts-ignore
              const status = statusConfig[job.JobStatus] || statusConfig.pending;

              return (
                <li
                  key={`${job.id}-${index}`}
                  style={{
                    marginBottom: '0.5rem',
                    fontSize: '14px'
                  }}
                >
                  <span style={{
                    color: status.color,
                    fontWeight: 600,
                    marginRight: '0.5rem'
                  }}>
                    [{status.label}]
                  </span>
                  {job.CollectionUID} | {job.FromLanguage}-&gt;{job.ToLanguage}| {job.JobStatusMoreInfo} | {job.SourceCollectionDocumentID}
                </li>
              );
            })}

            {/* 显示空状态 */}
            {jobs.length === 0 && (
              <Typography variant="pi" textAlign="center">
                暂无翻译任务
              </Typography>
            )}
          </ul>
        )}
      </CardBody>
    </Card>
  );
};

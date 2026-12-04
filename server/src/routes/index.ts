import execute_log_route from './execute-log-route';
import workflow_config_route from './workflow-config-route';
import translate_job_route from './translate-job-route';
import translate_setting_route from './translate-setting-route';
import ai_define_route from './ai-define-route';
import ai_button_route from './ai-button-route';
import custom_execute_log_route from './customs/custom-execute-log-route';
import custom_ai_button_route from './customs/custom-ai-button-route';
import custom_workflow_config_route from './customs/custom-workflow-config-route';
import custom_translate_job_route from './customs/custom-translate-job-route';
import custom_ai_define_route from './customs/custom-ai-define-route';
import custom_translation_setting_route from './customs/custom-translation-setting-route';

const routes = {
  'ai-button-admin-route': custom_ai_button_route,
  'execute-log-admin-route': custom_execute_log_route,
  "workflow-config-admin-route": custom_workflow_config_route,
  "translate-job-admin-route": custom_translate_job_route,
  "ai-define-admin-route": custom_ai_define_route,
  "translation-setting-admin-route": custom_translation_setting_route,
  'article-ai-admin-route': {
    type: 'admin',
    routes: [
      {
        method: 'POST',
        path: '/invoke-article-generation',
        handler: 'article_ai_controller.invoke_article_generation',
        config: {
          policies: [],
        },
      },
      {
        method: 'POST',
        path: '/invoke-article-illustration',
        handler: 'article_ai_controller.invoke_article_illustration',
        config: {
          policies: [],
        },
      },
      {
        method: 'POST',
        path: '/invoke-article-polish',
        handler: 'article_ai_controller.invoke_article_polish',
        config: {
          policies: [],
        },
      },
      {
        method: 'POST',
        path: '/invoke-translate',
        handler: 'translate_controller.invoke_translate',
        config: {
          policies: [],
        },
      },
      {
        method: 'POST',
        path: '/invoke-translate-single-document',
        handler: 'translate_controller.invoke_translate_single_document',
        config: {
          policies: [],
        },
      },
    ],
  },
  "execute-log": execute_log_route,
  "workflow-config": workflow_config_route,
  "translate-job": translate_job_route,
  "translate-setting": translate_setting_route,
  "ai-define": ai_define_route,
  "ai-button": ai_button_route
};

export default routes;

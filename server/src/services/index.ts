import article_ai_service from './article_ai_service';
import execute_log_service from './execute-log-service';
import workflow_config_service from './workflow-config-service';
import translate_job_service from './translate-job-service';
import translate_setting_service from './translate-setting-service';
import translate_service from './translate-service';
import ai_define_service from './ai-define-service';
import ai_button_service from './ai-button-service';

export default {
  "article-ai": article_ai_service,
  "execute-log": execute_log_service,
  "workflow-config": workflow_config_service,
  "translate-job": translate_job_service,
  "translate-setting": translate_setting_service,
  "translate-service": translate_service,
  "ai-define": ai_define_service,
  "ai-button": ai_button_service,
};

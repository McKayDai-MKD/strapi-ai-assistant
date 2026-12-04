import article_ai_controller from './article-ai-controller';
import execute_log_controller from './execute-log-controller';
import workflow_config_controller from './workflow-config-controller';
import translate_job_controller from './translate-job-controller';
import translate_setting_controller from './translate-setting-controller';
import translate_controller from  './translate-controller';
import ai_define_controller from './ai-define-controller';
import ai_button_controller from './ai-button-controller';
import ai_button_custom_controller from './customs/ai-button-custom-controller';
import execute_log_custom_controller from './customs/execute-log-custom-controller';

import ai_define_custom_controller from './customs/ai-define-custom-controller';
import translate_job_custom_controller from './customs/translate-job-custom-controller';
import workflow_config_custom_controller from './customs/workflow-config-custom-controller';

import translation_setting_custom_controller from './customs/translation-setting-custom-controller';


export default {
  article_ai_controller,
  'execute-log': execute_log_controller,
  'workflow-config': workflow_config_controller,
  'translate-job': translate_job_controller,
  'translate-setting': translate_setting_controller,
  "translate_controller": translate_controller,
  "ai-define": ai_define_controller,
  "ai-button": ai_button_controller,
  "ai_button_custom_controller": ai_button_custom_controller,
  "execute_log_custom_controller": execute_log_custom_controller,
  "ai_define_custom_controller": ai_define_custom_controller,
  "translate_job_custom_controller": translate_job_custom_controller,
  "workflow_config_custom_controller": workflow_config_custom_controller,
  "translation_setting_custom_controller": translation_setting_custom_controller
};

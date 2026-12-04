import execute_log_schema from './execute-log-schema.json';
import workflow_config_schema from './workflow-config-schema.json';
import translate_job_schema from './translate-job-schema.json';
import translate_setting_schema from './translate-setting-schema.json';
import ai_define_schema from  './ai-define-schema.json';
import ai_button_schema from './ai-button-schema.json';


export default {
  "execute-log": {
    schema: execute_log_schema
  },
  "workflow-config": {
    schema: workflow_config_schema
  },
  "translate-job": {
    schema: translate_job_schema
  },
  "translate-setting": {
    schema: translate_setting_schema
  },
  "ai-define": {
    schema: ai_define_schema
  },
  "ai-button": {
    schema: ai_button_schema
  }
};

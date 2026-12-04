export default {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/workflow-config/list',
      handler: 'workflow_config_custom_controller.list',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/workflow-config/get-one',
      handler: 'workflow_config_custom_controller.getOne',
      config: {
        policies: [],
      },
    },
  ]
};

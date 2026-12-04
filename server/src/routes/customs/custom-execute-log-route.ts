export default {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/execute-log/list',
      handler: 'execute_log_custom_controller.list',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/execute-log/get-one',
      handler: 'execute_log_custom_controller.getOne',
      config: {
        policies: [],
      },
    },
  ]
};

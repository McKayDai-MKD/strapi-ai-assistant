export default {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/ai-define/list',
      handler: 'ai_define_custom_controller.list',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/ai-define/get-one',
      handler: 'ai_define_custom_controller.getOne',
      config: {
        policies: [],
      },
    },
  ]
};

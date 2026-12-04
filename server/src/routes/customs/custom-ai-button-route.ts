export default {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/ai-button/listview-buttons',
      handler: 'ai_button_custom_controller.getListViewButtons',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/ai-button/editview-buttons',
      handler: 'ai_button_custom_controller.getEditViewButtons',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/ai-button/list',
      handler: 'ai_button_custom_controller.list',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/ai-button/get-one',
      handler: 'ai_button_custom_controller.getOne',
      config: {
        policies: [],
      },
    },

    {
      method: 'POST',
      path: '/ai-button/create',
      handler: 'ai_button_custom_controller.create',
      config: {
        policies: [],
      },
    },
    {
      method: 'POST',
      path: '/ai-button/update',
      handler: 'ai_button_custom_controller.update',
      config: {
        policies: [],
      },
    },
    {
      method: 'POST',
      path: '/ai-button/delete',
      handler: 'ai_button_custom_controller.delete',
      config: {
        policies: [],
      },
    },
  ]
};

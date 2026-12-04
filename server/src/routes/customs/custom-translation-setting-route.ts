export default {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/translation-setting/get-one',
      handler: 'translation_setting_custom_controller.getOne',
      config: {
        policies: [],
      },
    },
  ]
};

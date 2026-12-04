export default {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/translate-job/list',
      handler: 'translate_job_custom_controller.list',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/translate-job/get-one',
      handler: 'translate_job_custom_controller.getOne',
      config: {
        policies: [],
      },
    },
  ]
};

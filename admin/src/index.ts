import * as yup from 'yup';
import { getTranslation } from './utils/getTranslation';
import { PLUGIN_ID } from './pluginId';
import { Initializer } from './components/Initializer';
import { PluginIcon, ChatIcon } from './components/PluginIcon';
import injector from './injector';


export default {
  register(app: any) {
    // app.addMenuLink({
    //   to: `plugins/${PLUGIN_ID}/config`,
    //   icon: PluginIcon,
    //   intlLabel: {
    //     id: `${PLUGIN_ID}.plugin.config.name`,
    //     defaultMessage: PLUGIN_ID,
    //   },
    //   Component: async () => {
    //     const { App } = await import('./pages/App');

    //     return App;
    //   },
    // });

    app.addMenuLink({
      to: `plugins/${PLUGIN_ID}/chat`,
      icon: ChatIcon,
      intlLabel: {
        id: `${PLUGIN_ID}.plugin.chat.name`,
        defaultMessage: PLUGIN_ID,
      },
      Component: async () => {
        const { App } = await import('./chat-pages/App');

        return App;
      },
    });



    app.registerPlugin({
      id: PLUGIN_ID,
      initializer: Initializer,
      isReady: false,
      name: PLUGIN_ID
    });

    injector.register(app);

    console.info("before powereditor register");

    app.customFields.register({
      name: 'powereditor',
      pluginId: 'mckay-ai',
      type: 'text', // 必须与服务器端一致
      intlLabel: {
        id: 'mckay-ai.powereditor.label',
        defaultMessage: 'Power Editor',
      },
      intlDescription: {
        id: 'mckay-ai.powereditor.description',
        defaultMessage: 'Power Editor',
      },
      components: {
        Input: async () => import('./components/powereditor'),
      },
      options: {
        base: [
          {
            intlLabel: {
              id: 'powereditor.usage.label',
              defaultMessage: 'Choose editor usage',
            },
            description: {
              id: 'powereditor.usage.description',
              defaultMessage: "Do you need more or less features?",
            },
            name: 'options.usage',
            type: 'select',
            options: [
              {
                key: 'normal',
                value: 'normal',
                metadatas: {
                  intlLabel: {
                    id: 'powereditor.usage.normal.label',
                    defaultMessage: 'Normal Html Editor'
                  }
                }
              },
              {
                key: 'siteDesigner',
                value: 'siteDesigner',
                metadatas: {
                  intlLabel: {
                    id: 'powereditor.usage.siteDesigner.label',
                    defaultMessage: 'Site Designer'
                  }
                }
              }
            ],
          },
        ],
        validator: args => ( {
          usage: yup.string().required( {
            id: 'powereditor.usage.error.required',
            defaultMessage: 'Editor usage is required',
          } ),
        } ),
      },
    });
  },

  async registerTrads({ locales }: { locales: string[] }) {
    return Promise.all(
      locales.map(async (locale) => {
        try {
          const { default: data } = await import(`./translations/${locale}.json`);

          return { data, locale };
        } catch {
          return { data: {}, locale };
        }
      })
    );
  },
};

import type { Core } from '@strapi/strapi';
import locale_collection_define_schema from './components/locale/collection-define.json';
import locale_connect_property_schema from './components/locale/connect-property.json';
import locale_property_schema from './components/locale/property.json';
import locale_collection_define_simple_schema from './components/locale/collection-define-simple.json';
import components_uicomponent_properties_schema from './components/uicomponent/property.json';
import theme_dynamic_config_schema from './components/theme/dynamic-config.json';

const register = ({ strapi }: { strapi: Core.Strapi }) => {
  // register phase

  strapi.components[locale_collection_define_schema["uid"]] = locale_collection_define_schema;
  strapi.components[locale_connect_property_schema["uid"]] = locale_connect_property_schema;
  strapi.components[locale_property_schema["uid"]] = locale_property_schema;
  strapi.components[locale_collection_define_simple_schema["uid"]] = locale_collection_define_simple_schema;
  strapi.components[components_uicomponent_properties_schema["uid"]] = components_uicomponent_properties_schema;
  strapi.components[theme_dynamic_config_schema["uid"]] = theme_dynamic_config_schema;

  strapi.customFields.register({
    name: 'powereditor',
    plugin: 'mckay-ai',
    type: 'text'
  });
  console.log('powereditor registered in server');
};

export default register;

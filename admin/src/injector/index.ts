import { InvokeAIWorkflowButton } from '../components/InvokeAIWorkflowButton';
import { IllustrationButton } from '../components/IllustrationButton';
import { PolishButton } from '../components/PolishButton';
import { SelectTranslateButton } from '../components/SelectTranslateButton';
import { SelectTranslateButtonForSingleCollection } from '../components/SelectTranslateButtonForSingleCollection';
import { TranslationTaskPanel } from '../components/TranslationTaskPanel';



// Strapi 5.2+ 注入规范
export default {
  register(app: any) {
    app.getPlugin('content-manager').injectComponent('editView', 'right-links', {
      name: 'InvokeAIWorkflowButton',
      Component: InvokeAIWorkflowButton
    });

    app.getPlugin('content-manager').injectComponent('editView', 'right-links', {
      name: 'PolishButton',
      Component: PolishButton
    });

    app.getPlugin('content-manager').injectComponent('editView', 'right-links', {
      name: 'IllustrationButton',
      Component: IllustrationButton
    });

    app.getPlugin('content-manager').injectComponent('editView', 'right-links', {
      name: 'SelectTranslateButton',
      Component: SelectTranslateButton
    });

    app.getPlugin('content-manager').injectComponent('editView', 'right-links', {
      name: 'SelectTranslateButtonForSingleCollection',
      Component: SelectTranslateButtonForSingleCollection
    });

    app.getPlugin('content-manager').injectComponent('editView', 'right-links', {
      name: 'TranslationTaskPanel',
      Component: TranslationTaskPanel
    });
  },
};

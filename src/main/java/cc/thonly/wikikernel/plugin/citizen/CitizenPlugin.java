package cc.thonly.wikikernel.plugin.citizen;

import cc.thonly.wikikernel.common.extension.HtmlHeadProvider;
import cc.thonly.wikikernel.common.extension.MessageBundle;
import cc.thonly.wikikernel.common.extension.SiteSettingsSection;
import cc.thonly.wikikernel.common.extension.Skin;
import cc.thonly.wikikernel.common.plugin.PluginContext;
import cc.thonly.wikikernel.common.plugin.PluginDescriptor;
import cc.thonly.wikikernel.common.plugin.WikiPlugin;
import cc.thonly.wikikernel.common.service.SiteConfig;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.MessageSource;

public class CitizenPlugin implements WikiPlugin {
    @Autowired private SiteConfig config;
    @Autowired private MessageSource messages;

    @Override public PluginDescriptor descriptor() {
        return new PluginDescriptor("citizen", "Citizen", "1.0.0", "Citizen skin adapted for WikiKernel");
    }

    @Override public void onStart(PluginContext context) {
        context.register(MessageBundle.class, new CitizenMessages());
        context.register(Skin.class, new CitizenSkin(config));
        var appearance = new CitizenAppearance(config, messages);
        context.register(SiteSettingsSection.class, appearance);
        context.register(HtmlHeadProvider.class, appearance);
    }
}

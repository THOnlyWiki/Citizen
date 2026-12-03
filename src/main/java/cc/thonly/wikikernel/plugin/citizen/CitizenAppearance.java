package cc.thonly.wikikernel.plugin.citizen;

import cc.thonly.wikikernel.common.extension.HeadContext;
import cc.thonly.wikikernel.common.extension.HtmlHeadProvider;
import cc.thonly.wikikernel.common.extension.SettingField;
import cc.thonly.wikikernel.common.extension.SiteSettingsSection;
import cc.thonly.wikikernel.common.service.SiteConfig;
import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
import java.util.List;

/** Site appearance settings and their application to Citizen pages. */
public class CitizenAppearance implements SiteSettingsSection, HtmlHeadProvider {
    public static final String ACCENT_KEY = "citizen.accent";
    public static final String LOGO_KEY = "citizen.logo";
    private final SiteConfig config;
    private final MessageSource messages;
    public CitizenAppearance(SiteConfig config, MessageSource messages) { this.config = config; this.messages = messages; }
    @Override public String id() { return "citizen"; }
    @Override public String title() { return message("citizen.settings.title"); }
    @Override public String description() { return message("citizen.settings.description"); }
    @Override public int order() { return 155; }
    @Override public List<SettingField> fields() {
        return List.of(SettingField.text(ACCENT_KEY, message("citizen.settings.accent"), "#3366cc"),
                SettingField.text(LOGO_KEY, message("citizen.settings.logo"), "/img/wiki-logo.svg"));
    }
    @Override public boolean siteWide() { return true; }
    @Override public List<String> headItems(HeadContext context) {
        return List.of("<script src=\"/skins/citizen/citizen-init.js?v=1.0.0\"></script>",
                "<style>html.citizen-header-position-left{--citizen-accent:" + accent(config.get(ACCENT_KEY, "")) + ";}</style>");
    }
    public static String accent(String value) {
        return value != null && value.trim().matches("#[0-9a-fA-F]{6}") ? value.trim() : "#3366cc";
    }
    private String message(String key) { return messages.getMessage(key, null, LocaleContextHolder.getLocale()); }
}

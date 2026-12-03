package cc.thonly.wikikernel.plugin.citizen;

import cc.thonly.wikikernel.common.extension.Skin;
import cc.thonly.wikikernel.common.service.SiteConfig;
import java.util.List;

public class CitizenSkin implements Skin {
    private final SiteConfig config;
    public CitizenSkin(SiteConfig config) { this.config = config; }
    @Override public String id() { return "citizen"; }
    @Override public String displayName() { return "Citizen"; }
    @Override public String description() { return "Responsive Citizen skin with neutral site colors"; }
    @Override public String version() { return "1.0.0"; }
    @Override public int order() { return 45; }
    @Override public List<String> stylesheets() { return List.of("/skins/citizen/citizen-upstream.css"); }
    @Override public List<String> scripts() { return List.of("/skins/citizen/citizen.js"); }
    @Override public String logoUrl() { return config.get(CitizenAppearance.LOGO_KEY, Skin.super.logoUrl()).trim(); }
}

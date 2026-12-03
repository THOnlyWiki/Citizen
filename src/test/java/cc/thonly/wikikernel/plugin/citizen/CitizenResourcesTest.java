package cc.thonly.wikikernel.plugin.citizen;

import org.junit.jupiter.api.Test;
import java.nio.charset.StandardCharsets;
import java.util.regex.Pattern;
import static org.junit.jupiter.api.Assertions.*;

class CitizenResourcesTest {
    @Test void allStylesheetAssetsAreLocalAndPackaged() throws Exception {
        var loader = getClass().getClassLoader();
        String base = "static/skins/citizen/";
        try (var stream = loader.getResourceAsStream(base + "citizen-upstream.css")) {
            assertNotNull(stream);
            String css = new String(stream.readAllBytes(), StandardCharsets.UTF_8);
            var matcher = Pattern.compile("url\\(['\"]?([^)'\"]+)").matcher(css);
            int count = 0;
            while (matcher.find()) {
                String url = matcher.group(1);
                if (url.startsWith("data:")) continue;
                assertTrue(url.startsWith("assets/"), url);
                assertNotNull(loader.getResource(base + url), url);
                count++;
            }
            assertTrue(count > 70);
        }
    }

    @Test void appearanceMessagesExistForEverySupportedInterfaceLanguage() {
        var messages = new CitizenMessages().messages();
        for (String language : new String[]{"zh", "en", "ja", "zh-TW", "zh-HK"}) {
            assertNotNull(messages.get(language), language);
            assertEquals(messages.get("zh").keySet(), messages.get(language).keySet(), language);
            assertFalse(messages.get(language).get("skin.citizen.name").isBlank());
        }
    }
}

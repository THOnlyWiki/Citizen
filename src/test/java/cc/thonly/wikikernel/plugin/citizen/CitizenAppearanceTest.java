package cc.thonly.wikikernel.plugin.citizen;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class CitizenAppearanceTest {
    @Test void acceptsOnlyCompleteHexColorsInInlineCss() {
        assertEquals("#3366cc", CitizenAppearance.accent(null));
        assertEquals("#3366cc", CitizenAppearance.accent(""));
        assertEquals("#A1b2C3", CitizenAppearance.accent("  #A1b2C3  "));
        for (String input : new String[]{"red", "#abc", "#12345678", "#123456;}", "</style><script>alert(1)</script>"}) {
            assertEquals("#3366cc", CitizenAppearance.accent(input));
        }
    }
}

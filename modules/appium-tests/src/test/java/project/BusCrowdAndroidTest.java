package project;

import java.net.URL;
import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.remote.DesiredCapabilities;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import io.appium.java_client.AppiumDriver;

public class BusCrowdAndroidTest {
    private AppiumDriver driver;

    @BeforeMethod
    public void setUp() throws Exception {
        DesiredCapabilities caps = new DesiredCapabilities();
        caps.setCapability("platformName", "Android");
        caps.setCapability("appium:automationName", "UiAutomator2");
        caps.setCapability("appium:deviceName", "Android Emulator");
        caps.setCapability("browserName", "Chrome");
        caps.setCapability("appium:newCommandTimeout", 120);
        driver = new AppiumDriver(new URL("http://127.0.0.1:4723"), caps);
    }

    @Test
    public void websiteOpensInAndroidChrome() {
        driver.get(System.getProperty("app.url", "http://10.0.2.2:5500/"));
        WebElement body = new WebDriverWait(driver, Duration.ofSeconds(25))
            .until(d -> d.findElement(By.tagName("body")));
        String text = body.getText().toLowerCase();
        Assert.assertTrue(text.length() > 0, "Website body should not be empty.");
        Assert.assertTrue(text.contains("bus") || text.contains("crowd"),
            "Android Chrome should display project-related page content.");
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        if (driver != null) driver.quit();
    }
}

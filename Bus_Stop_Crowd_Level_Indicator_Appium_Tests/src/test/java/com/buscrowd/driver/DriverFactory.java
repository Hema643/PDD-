package com.buscrowd.driver;

import com.buscrowd.config.TestConfig;
import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;

import java.net.MalformedURLException;
import java.net.URL;
import java.time.Duration;

public final class DriverFactory {
    private static final ThreadLocal<AndroidDriver> DRIVER = new ThreadLocal<>();

    private DriverFactory() {}

    public static AndroidDriver createDriver() {
        UiAutomator2Options options = new UiAutomator2Options()
                .setDeviceName(TestConfig.get("device.name", "Android Emulator"))
                .setAutomationName(TestConfig.get("automation.name", "UiAutomator2"))
                .withBrowserName(TestConfig.get("browser.name", "Chrome"))
                .setNewCommandTimeout(Duration.ofSeconds(
                        Long.parseLong(TestConfig.get("new.command.timeout", "120"))));

        // Appium 2 / UiAutomator2 can download a compatible ChromeDriver when
        // the server is configured with --allow-insecure chromedriver_autodownload.
        options.setCapability("appium:chromedriverAutodownload", true);

        try {
            AndroidDriver driver = new AndroidDriver(new URL(TestConfig.serverUrl()), options);
            driver.manage().timeouts().implicitlyWait(Duration.ZERO);
            DRIVER.set(driver);
            return driver;
        } catch (MalformedURLException e) {
            throw new IllegalArgumentException("Invalid Appium server URL: " + TestConfig.serverUrl(), e);
        }
    }

    public static AndroidDriver getDriver() {
        return DRIVER.get();
    }

    public static void quitDriver() {
        AndroidDriver driver = DRIVER.get();
        if (driver != null) {
            try { driver.quit(); } finally { DRIVER.remove(); }
        }
    }
}

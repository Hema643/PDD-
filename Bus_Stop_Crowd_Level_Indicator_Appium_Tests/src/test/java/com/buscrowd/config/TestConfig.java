package com.buscrowd.config;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Properties;

public final class TestConfig {
    private static final Properties PROPERTIES = new Properties();

    static {
        String external = System.getProperty("appium.config");
        try (InputStream in = external != null && Files.exists(Path.of(external))
                ? Files.newInputStream(Path.of(external))
                : TestConfig.class.getClassLoader().getResourceAsStream("appium.properties")) {
            if (in != null) PROPERTIES.load(in);
        } catch (IOException e) {
            throw new ExceptionInInitializerError(e);
        }
    }

    private TestConfig() {}

    public static String get(String key, String fallback) {
        return System.getProperty(key, PROPERTIES.getProperty(key, fallback));
    }

    public static String baseUrl() { return get("base.url", "http://10.0.2.2:5500/index.html"); }
    public static String serverUrl() { return get("appium.server.url", "http://127.0.0.1:4723"); }
    public static long waitSeconds() {
        return Long.parseLong(get("explicit.wait.seconds", "15"));
    }
}

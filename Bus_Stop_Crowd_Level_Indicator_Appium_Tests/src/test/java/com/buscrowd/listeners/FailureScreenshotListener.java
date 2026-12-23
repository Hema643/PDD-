package com.buscrowd.listeners;

import com.buscrowd.driver.DriverFactory;
import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.testng.ITestListener;
import org.testng.ITestResult;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class FailureScreenshotListener implements ITestListener {
    @Override
    public void onTestFailure(ITestResult result) {
        AndroidDriver driver = DriverFactory.getDriver();
        if (driver == null) return;

        try {
            Path directory = Path.of("test-output", "screenshots");
            Files.createDirectories(directory);
            String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd-HHmmss"));
            String safeName = result.getMethod().getMethodName().replaceAll("[^a-zA-Z0-9_-]", "_");
            Path destination = directory.resolve(safeName + "-" + timestamp + ".png");
            Files.copy(((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE).toPath(),
                    destination, StandardCopyOption.REPLACE_EXISTING);
            System.out.println("Failure screenshot saved: " + destination.toAbsolutePath());
        } catch (IOException | RuntimeException e) {
            System.err.println("Could not save failure screenshot: " + e.getMessage());
        }
    }
}

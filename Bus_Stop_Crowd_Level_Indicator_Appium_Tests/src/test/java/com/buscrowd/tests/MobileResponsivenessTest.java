package com.buscrowd.tests;

import org.openqa.selenium.Dimension;
import org.testng.Assert;
import org.testng.annotations.Test;

public class MobileResponsivenessTest extends BaseTest {

    @Test(description = "Verify application renders in Android mobile viewport")
    public void pageRendersInMobileViewport() {
        Dimension size = driver.manage().window().getSize();
        Assert.assertTrue(size.getWidth() > 0 && size.getHeight() > 0,
                "Android Chrome should report a valid viewport size");
        Assert.assertTrue(driver.getTitle().contains("Bus Stop Crowd Level Indicator"),
                "Expected project page title");
        Assert.assertTrue(driver.findElement(org.openqa.selenium.By.cssSelector(".topbar")).isDisplayed(),
                "Top navigation should be visible on mobile");
    }

    @Test(description = "Verify mobile navigation can switch between views")
    public void mobileNavigationSwitchesViews() {
        driver.findElement(org.openqa.selenium.By.cssSelector(".nav-link[data-view='prediction']")).click();
        Assert.assertTrue(driver.findElement(org.openqa.selenium.By.id("prediction")).isDisplayed(),
                "Prediction view should be displayed after navigation");
    }
}

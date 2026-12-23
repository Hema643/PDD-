package com.buscrowd.pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.Select;

public class RouteFinderPage extends BasePage {
    public RouteFinderPage(AndroidDriver driver) { super(driver); }

    public void open() { openView("routes"); }

    public void chooseFrom(String stop) {
        new Select(byId("route-from")).selectByVisibleText(stop);
    }

    public void chooseTo(String stop) {
        new Select(byId("route-to")).selectByVisibleText(stop);
    }

    public void search() { clickCss("#find-route"); }

    public String resultsText() {
        return byId("route-results").getText();
    }
}

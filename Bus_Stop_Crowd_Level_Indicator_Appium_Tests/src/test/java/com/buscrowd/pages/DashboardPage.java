package com.buscrowd.pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;

public class DashboardPage extends BasePage {
    public DashboardPage(AndroidDriver driver) { super(driver); }

    public boolean isDashboardVisible() {
        return byId("dashboard").isDisplayed() && byCss("#kpis").isDisplayed();
    }

    public int kpiCount() {
        return driver.findElements(By.cssSelector("#kpis .kpi")).size();
    }

    public String dashboardHeading() {
        return text("#dashboard h1");
    }

    public void openCrowdMonitoring() { openView("crowd"); }

    public boolean crowdTableVisible() {
        return byId("crowd-table").isDisplayed();
    }

    public void selectCrowdFilter(String level) {
        byId("crowd-filter").click();
        byId("crowd-filter").sendKeys(level);
    }

    public String crowdTableText() { return text("#crowd-table"); }
}

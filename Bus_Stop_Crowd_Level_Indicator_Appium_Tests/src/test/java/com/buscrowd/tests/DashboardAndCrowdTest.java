package com.buscrowd.tests;

import com.buscrowd.pages.DashboardPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class DashboardAndCrowdTest extends BaseTest {

    @Test(description = "Verify dashboard opens and displays summary cards")
    public void dashboardDisplaysSummaryCards() {
        DashboardPage page = new DashboardPage(driver);
        Assert.assertTrue(page.isDashboardVisible(), "Dashboard should be visible");
        Assert.assertEquals(page.kpiCount(), 4, "Expected four dashboard KPI cards");
        Assert.assertEquals(page.dashboardHeading(), "Transport dashboard");
    }

    @Test(description = "Verify navigation to crowd monitoring")
    public void crowdMonitoringNavigationWorks() {
        DashboardPage page = new DashboardPage(driver);
        page.openCrowdMonitoring();
        Assert.assertTrue(page.crowdTableVisible(), "Crowd monitoring table should be visible");
        Assert.assertTrue(page.crowdTableText().contains("Tambaram"),
                "Sample stop should be present in crowd monitoring");
    }

    @Test(description = "Verify crowd filter can select High crowd stops")
    public void highCrowdFilterWorks() {
        DashboardPage page = new DashboardPage(driver);
        page.openCrowdMonitoring();
        page.selectCrowdFilter("High");
        Assert.assertTrue(page.crowdTableText().contains("High"),
                "Filtered table should show High crowd classification");
    }
}

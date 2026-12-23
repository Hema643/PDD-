package com.buscrowd.tests;

import com.buscrowd.pages.RouteFinderPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class RouteFinderTest extends BaseTest {

    @Test(description = "Verify supported route search returns a demonstration route")
    public void validRouteSearchReturnsResult() {
        RouteFinderPage page = new RouteFinderPage(driver);
        page.open();
        page.chooseFrom("Tambaram");
        page.chooseTo("Guindy");
        page.search();
        Assert.assertTrue(page.resultsText().contains("M18") || page.resultsText().contains("18A"),
                "Expected demonstration bus route to be displayed");
    }

    @Test(description = "Verify unsupported route pair returns no route")
    public void unsupportedRouteShowsEmptyMessage() {
        RouteFinderPage page = new RouteFinderPage(driver);
        page.open();
        page.chooseFrom("Tambaram");
        page.chooseTo("Porur");
        page.search();
        Assert.assertTrue(page.resultsText().contains("No demonstration route found"),
                "Unsupported route should show the no-result message");
    }
}

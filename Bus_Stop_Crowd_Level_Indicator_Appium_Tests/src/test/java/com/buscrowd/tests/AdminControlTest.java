package com.buscrowd.tests;

import com.buscrowd.pages.AdminPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class AdminControlTest extends BaseTest {

    @Test(description = "Verify admin can add a valid bus stop")
    public void adminCanAddStop() {
        AdminPage page = new AdminPage(driver);
        page.open();
        page.addStop("Appium Test Stop", "20", "60");
        Assert.assertTrue(page.message().contains("Valid stop record."),
                "Valid record should be accepted");
        Assert.assertTrue(page.stopAppears("Appium Test Stop"),
                "New stop should appear in admin table");
    }

    @Test(description = "Verify admin form rejects passenger count above capacity")
    public void adminRejectsPassengersAboveCapacity() {
        AdminPage page = new AdminPage(driver);
        page.open();
        page.addStop("Invalid Capacity Stop", "75", "60");
        Assert.assertTrue(page.message().contains("Passengers cannot exceed capacity."),
                "Invalid capacity should be rejected");
        Assert.assertFalse(page.stopAppears("Invalid Capacity Stop"),
                "Invalid stop should not be saved");
    }

    @Test(description = "Verify admin can edit an existing sample stop")
    public void adminCanEditExistingStop() {
        AdminPage page = new AdminPage(driver);
        page.open();
        page.editStop("Tambaram", "Tambaram Appium Updated", "50", "100");
        Assert.assertTrue(page.stopAppears("Tambaram Appium Updated"),
                "Updated stop name should appear in the admin table");
    }
}

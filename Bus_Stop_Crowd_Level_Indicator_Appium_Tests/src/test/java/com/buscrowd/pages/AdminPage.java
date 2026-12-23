package com.buscrowd.pages;

import io.appium.java_client.android.AndroidDriver;

public class AdminPage extends BasePage {
    public AdminPage(AndroidDriver driver) { super(driver); }

    public void open() { openView("admin"); }

    public void addStop(String name, String passengers, String capacity) {
        type("stop-name", name);
        type("passengers", passengers);
        type("capacity", capacity);
        clickCss("#stop-form button[type='submit']");
    }

    public String message() {
        return byId("form-message").getText();
    }

    public boolean stopAppears(String name) {
        return byId("admin-table").getText().contains(name);
    }

    public void editStop(String oldName, String newName, String passengers, String capacity) {
        clickCss("#admin-table tr:has(td:first-child)");
        // Find the row by its visible stop name and use its Edit button.
        driver.findElements(org.openqa.selenium.By.cssSelector("#admin-table tbody tr"))
                .stream()
                .filter(row -> row.getText().contains(oldName))
                .findFirst()
                .orElseThrow(() -> new AssertionError("Stop not found: " + oldName))
                .findElement(org.openqa.selenium.By.cssSelector("[data-edit]")).click();
        type("stop-name", newName);
        type("passengers", passengers);
        type("capacity", capacity);
        clickCss("#stop-form button[type='submit']");
    }
}

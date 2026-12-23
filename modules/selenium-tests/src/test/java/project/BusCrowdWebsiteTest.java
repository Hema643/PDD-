package project;

import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

public class BusCrowdWebsiteTest {
    private WebDriver driver;

    @BeforeMethod
    public void setUp() {
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new", "--no-sandbox", "--disable-dev-shm-usage",
                             "--window-size=1365,900");
        driver = new ChromeDriver(options);
    }

    @Test
    public void websiteLoadsAndShowsProjectContent() {
        String url = System.getProperty("app.url", "http://127.0.0.1:5500/");
        driver.get(url);
        new WebDriverWait(driver, Duration.ofSeconds(15))
            .until(d -> d.findElement(By.tagName("body")).isDisplayed());

        String bodyText = driver.findElement(By.tagName("body")).getText().toLowerCase();
        Assert.assertTrue(driver.getTitle() != null, "Browser should read a page title.");
        Assert.assertTrue(bodyText.length() > 0, "The page body should not be empty.");
        Assert.assertTrue(
            bodyText.contains("bus") || bodyText.contains("crowd"),
            "Page should contain project-related text. Check that the correct website is served."
        );
    }

    @Test
    public void pageHasNoBrokenDocumentState() {
        driver.get(System.getProperty("app.url", "http://127.0.0.1:5500/"));
        Assert.assertEquals(driver.getCurrentUrl().contains("127.0.0.1"), true,
                            "Browser should reach the local test website.");
        Assert.assertTrue(driver.findElement(By.tagName("html")).isDisplayed());
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        if (driver != null) driver.quit();
    }
}

import { chromium } from 'playwright';

async function testLogin() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  console.log('📱 Navigating to http://localhost:5173...');
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });

  // Check if we're on login page
  const pageTitle = await page.title();
  console.log(`✅ Page loaded: "${pageTitle}"`);

  // Check for login form
  const emailInput = await page.$('input[type="email"]');
  if (emailInput) {
    console.log('✅ Login form found');
  }

  // Enter credentials
  console.log('\n🔐 Testing login with admin@example.com / Admin@123');
  await page.fill('input[type="email"]', 'admin@example.com');
  await page.fill('input[type="password"]', 'Admin@123');

  // Click login button
  await page.click('button:has-text("Sign in")');

  // Wait for redirect or dashboard to load
  await page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {});

  const currentUrl = page.url();
  console.log(`✅ After login, redirected to: ${currentUrl}`);

  // Check if we're on dashboard or home page
  const dashboardText = await page.textContent('body');
  if (dashboardText.includes('Ticket') || dashboardText.includes('Dashboard') || !currentUrl.includes('login')) {
    console.log('✅ Login successful - User is authenticated');
  } else {
    console.log('⚠️ Login may have failed - Still on login page');
  }

  // Take screenshot
  await page.screenshot({ path: 'login-success.png' });
  console.log('📸 Screenshot saved: login-success.png');

  await browser.close();
}

testLogin().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});

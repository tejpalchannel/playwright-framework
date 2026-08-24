import { test, expect } from '@playwright/test';

test('User can logout', async ({ page }) => {
//login 1st
await page.goto('https://www.saucedemo.com/');

// 2. Login with standard_user
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click(); 

  //3. logout
  await page.getByRole('button', {name:'Open Menu'}).click();
  await page.getByRole('link', {name:'Logout'}).click();
  //4. verify
await expect(page).toHaveURL('https://www.saucedemo.com/');
});
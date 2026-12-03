import { expect, test } from '@playwright/test'

// Demo account seeded in vesanre_test (docs/tai-khoan-demo.md).
const EMAIL = 'khach1@vesanre.demo'
const PASSWORD = 'Demo@123'

async function fillLogin(page, email, password) {
  await page.goto('/login')
  await page.getByLabel('Email').fill(email)
  await page.locator('#loginPw').fill(password)
  await page.getByRole('button', { name: /ĐĂNG NHẬP/ }).click()
}

test('TC-FE-LOGIN-01: đăng nhập thành công chuyển về trang chủ', async ({ page }) => {
  await fillLogin(page, EMAIL, PASSWORD)
  await expect(page).toHaveURL('/')
  await expect.poll(() => page.evaluate(() => localStorage.getItem('sporthub_session'))).not.toBeNull()
})

test('TC-FE-LOGIN-02: sai mật khẩu báo lỗi', async ({ page }) => {
  await fillLogin(page, EMAIL, 'SaiMatKhau@1')
  await expect(page.getByRole('alert')).toHaveText('Email hoặc mật khẩu không đúng.')
  await expect(page).toHaveURL(/\/login/)
})

test('TC-FE-LOGIN-03: email sai định dạng', async ({ page }) => {
  await fillLogin(page, 'khongphaiemail', PASSWORD)
  await expect(page.getByRole('alert')).toHaveText('Vui lòng nhập email hợp lệ.')
})

test('TC-FE-LOGIN-04: bỏ trống mật khẩu', async ({ page }) => {
  await fillLogin(page, EMAIL, '')
  await expect(page.getByRole('alert')).toHaveText('Vui lòng nhập mật khẩu.')
})

test('TC-FE-LOGIN-05: đăng nhập có ?next quay lại đúng trang', async ({ page }) => {
  await page.goto('/login?next=/profile')
  await page.getByLabel('Email').fill(EMAIL)
  await page.locator('#loginPw').fill(PASSWORD)
  await page.getByRole('button', { name: /ĐĂNG NHẬP/ }).click()
  await expect(page).toHaveURL('/profile')
})

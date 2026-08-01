import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import App from '../App'
import Contact from '../pages/Contact'
import ContactUs from '../pages/ContactUs'
import Pricing from '../pages/Pricing'

test('renders main page with project name', () => {
  render(<App />)
  expect(screen.getByText('سوشیال ایران')).toBeInTheDocument()
})

test('renders the contact page heading and description', () => {
  render(<Contact />)
  expect(screen.getByText('صفحه تماس')).toBeInTheDocument()
  expect(screen.getByText('این صفحه برای درج اطلاعات تماس یا فرم ارتباطی شما آماده است. محتوا را طبق نیاز خود ویرایش کنید.')).toBeInTheDocument()
})

test('shows a success message after a valid contact us form submission', () => {
  render(<ContactUs />)

  fireEvent.change(screen.getByLabelText('نام کامل'), { target: { value: 'پارسا محمدی' } })
  fireEvent.change(screen.getByLabelText('ایمیل'), { target: { value: 'parsa@example.com' } })
  fireEvent.change(screen.getByLabelText('شماره تلفن'), { target: { value: '09120000000' } })
  fireEvent.change(screen.getByLabelText('پیام'), { target: { value: 'درخواست مشاوره برای رشد اینستاگرام' } })
  fireEvent.click(screen.getByRole('button', { name: 'ارسال پیام' }))

  expect(screen.getByText('پیام شما با موفقیت ثبت شد.')).toBeInTheDocument()
})

test('allows selecting a pricing plan and shows the active selection', () => {
  render(<Pricing />)

  fireEvent.click(screen.getByRole('button', { name: 'انتخاب پلن سه ماهه' }))

  expect(screen.getByText('پلن انتخابی: سه ماهه')).toBeInTheDocument()
})

test('opens search and navigates to a page from the header', () => {
  render(<App />)

  fireEvent.click(screen.getByRole('button', { name: /search/i }))
  fireEvent.change(screen.getByPlaceholderText(/search/i), { target: { value: 'services' } })
  fireEvent.keyDown(screen.getByPlaceholderText(/search/i), { key: 'Enter', code: 'Enter' })

  expect(screen.getByText('صفحه خدمات')).toBeInTheDocument()
})

test('toggles the header theme between dark and light', () => {
  render(<App />)

  fireEvent.click(screen.getByRole('button', { name: /toggle dark mode/i }))

  expect(document.documentElement.getAttribute('data-theme')).toBe('light')
})

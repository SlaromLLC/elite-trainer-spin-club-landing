import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

describe('Elite Trainer Spin Club landing page', () => {
  it('renders Jessie’s identity and every primary contact action', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /elite trainer spin club/i })).toBeInTheDocument()
    expect(screen.getAllByText('Jessie Williams').length).toBeGreaterThan(0)
    expect(screen.getByText('Live breaks')).toBeInTheDocument()
    expect(screen.getByText('Foil pulls')).toBeInTheDocument()
    expect(screen.getByText('Sealed drops')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /follow on whatnot/i })[0]).toHaveAttribute(
      'href',
      'https://www.whatnot.com/user/elitetrainerspinclub',
    )
    expect(screen.getByRole('link', { name: /text jessie/i })).toHaveAttribute('href', 'sms:+15042148700')
    expect(screen.getByRole('link', { name: /call jessie/i })).toHaveAttribute('href', 'tel:+15042148700')
    expect(screen.getAllByRole('link', { name: /save my contact/i })[0]).toHaveAttribute('href', '/jessie-williams.vcf')
    expect(screen.getByRole('heading', { name: 'Collector picks' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /One Piece OP-16 Sleeved Booster Pack/i })).toHaveAttribute(
      'href',
      'https://www.whatnot.com/listing/TGlzdGluZ05vZGU6MTk4MDQwMDI3OA==',
    )
    expect(screen.getByRole('link', { name: /View Full Shop/i })).toHaveAttribute(
      'href',
      'https://www.whatnot.com/user/elitetrainerspinclub/shop',
    )
  })

  it('copies the current page URL and confirms it accessibly', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /copy page link/i }))

    await waitFor(() => expect(writeText).toHaveBeenCalledWith(window.location.href))
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Page link copied to your clipboard.'))
  })

  it('uses native sharing when available', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'share', { configurable: true, value: share })
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /share this page/i }))

    await waitFor(() => expect(share).toHaveBeenCalledWith(expect.objectContaining({
      title: 'Elite Trainer Spin Club',
      url: window.location.href,
    })))
  })
})

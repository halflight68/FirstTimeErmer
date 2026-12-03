import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import App from './App.jsx'

test("renders the initial count", async () => {
  const { getByText } = await render(<App />);
  await expect.element(getByText('0')).toBeInTheDocument();
});

test("fades out after inactivity", async () => {
  vi.useFakeTimers();
  const { getByText } = await render(<App />);
  await vi.advanceTimersByTimeAsync(10_000);
  await expect.element(getByText('0')).toHaveStyle({ opacity: '0' });
});

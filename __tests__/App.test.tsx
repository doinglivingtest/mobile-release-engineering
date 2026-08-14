import React from 'react';
import {
  fireEvent,
  render,
  screen,
} from '@testing-library/react-native';

import App from '../App';

describe('Mobile Release Engineering App', () => {
  it('renders the app title', async () => {
    await render(<App />);

    expect(
      screen.getByText('Mobile Release Engineering Lab'),
    ).toBeTruthy();
  });

  it('shows the release version', async () => {
    await render(<App />);

    expect(
      screen.getByTestId('release-version').props.children,
    ).toBe('1.0.0');
  });

  it('shows the build number', async () => {
    await render(<App />);

    expect(
      screen.getByTestId('release-build').props.children,
    ).toBe('1');
  });

  it('shows the environment', async () => {
    await render(<App />);

    expect(
      screen.getByTestId('release-environment').props.children,
    ).toBe('Development');
  });

  it('changes health status to HEALTHY', async () => {
    await render(<App />);

    expect(
      screen.getByTestId('health-status').props.children,
    ).toBe('UNKNOWN');

    await fireEvent.press(
      screen.getByTestId('health-check-button'),
    );

    expect(
      screen.getByTestId('health-status').props.children,
    ).toBe('HEALTHY');
  });
});
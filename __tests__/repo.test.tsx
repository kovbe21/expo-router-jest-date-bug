import { render, screen as simpleScreen } from '@testing-library/react-native';
import { screen as expoScreen, renderRouter } from 'expo-router/testing-library';

import HomeScreen from '@/app/index';
import { mockNow } from '../jest/constants';

describe('Date tests', () => {
  test('Date renders correctly on HomeScreen without expo-router/testing-library', async () => {
    console.log('[Simple] - Before render', new Date())
    await render(<HomeScreen />);
    console.log('[Simple] - after render: ', new Date())

    simpleScreen.getByText(mockNow.toISOString());
  });

  test('Date should render correctly with render-router as well', async () => {
    console.log('[Expo router] - Before render', new Date());
    await renderRouter({
      index: HomeScreen,
    })
    console.log('[Expo router] - After render', new Date());
    expoScreen.getByText(mockNow.toISOString())
  })
});

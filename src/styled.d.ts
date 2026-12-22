import 'styled-components';
import { appTheme } from './theme';

type AppThemeType = typeof appTheme;

declare module 'styled-components' {
  export interface DefaultTheme extends AppThemeType {}
}

import { MD3LightTheme } from 'react-native-paper';
import { extendTheme } from 'native-base';

// Custom spacing values for easy access
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
};

const theme = extendTheme({
  colors: {
    primary: {
      500: '#3b82f6', // custom primary
    },
  },
  space: spacing,
  components: {
    Button: {
      baseStyle: {
        rounded: 'lg',
      },
    },
  },
});

// Attach spacing to theme for convenience
theme.spacing = spacing;

export default theme;
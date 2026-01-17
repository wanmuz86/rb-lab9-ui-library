import { NativeBaseProvider, extendTheme } from 'native-base';
import  theme  from './src/theme';
import { Button } from 'native-base';
import {View} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Box, Text } from 'native-base';
import { Input } from 'native-base';
import React from 'react';
import { VStack, HStack, Switch, Divider } from 'native-base';
export default function App() {
  const nbTheme = extendTheme({
    colors: {
      primary: {
        500: theme.colors.primary,
      },
    },
    space: theme.spacing,
    fontConfig: {},
    fonts: {
      heading: 'System',
      body: 'System',
    },
  });

  return (
    <NativeBaseProvider theme={nbTheme}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: '#eef' }}>
          <View style={{ flex: 1, padding: 20 }}>
          <SettingsScreen />

          </View>
        </SafeAreaView>
      </SafeAreaProvider>

    </NativeBaseProvider>
  );
}

function MainScreen() {
  // Build UI components in this function.
  return (
    <>
    
     <Box
      bg="white"
      shadow={2}
      p={theme.spacing.lg}
      borderRadius={10}
      mt={4}
    >
      <Text fontSize="lg" fontWeight="bold">
        Profile Card
      </Text>
      <Text color="gray.500" mt={2}>
        Styled using NativeBase components.
      </Text>
    </Box>
    <Input
      placeholder="Enter your name"
      variant="outline"
      mt={4}
      borderColor="primary.500"
    />

    <Button colorScheme="primary" mt={5} onPress={() => {}}>
      Save Profile
    </Button>
</>
  )
}
function SettingsItem({ label, value, onToggle }) {
  return (
    <HStack
      alignItems="center"
      justifyContent="space-between"
      py={3}
    >
      <Text fontSize="md">{label}</Text>
      <Switch
        isChecked={value}
        onToggle={onToggle}
        colorScheme="primary"
      />
    </HStack>
  );
}
function SettingsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const [backupEnabled, setBackupEnabled] = React.useState(true);

  return (
    <Box flex={1} px={4} py={6}>
      <Text fontSize="xl" fontWeight="bold" mb={4}>
        Settings
      </Text>

      <VStack space={1}>
        <SettingsItem
          label="Enable notifications"
          value={notificationsEnabled}
          onToggle={() => setNotificationsEnabled(v => !v)}
        />
        <Divider />
        <SettingsItem
          label="Dark mode"
          value={darkMode}
          onToggle={() => setDarkMode(v => !v)}
        />
        <Divider />
        <SettingsItem
          label="Cloud backup"
          value={backupEnabled}
          onToggle={() => setBackupEnabled(v => !v)}
        />
      </VStack>
    </Box>
  );
}

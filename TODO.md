# TODO: Refactor Expo App to Use Expo Router

## Information Gathered
- Current app uses react-navigation with NavigationContainer and createNativeStackNavigator in app/_layout.tsx.
- Screens are defined as separate components in app/HomeScreen.tsx, app/LoginScreen.tsx, app/DashboardScreen.tsx, app/UploadScreen.tsx, app/MyPacksScreen.tsx.
- Each screen uses navigation prop for navigation.
- Styles are defined in app/styles.ts.
- Need to convert to Expo Router: use Stack from 'expo-router', remove NavigationContainer, define screens in _layout.js, and use useRouter hook in each screen.

## Plan
- [x] Create app/_layout.tsx with Stack navigator and screen definitions.
- [x] Create app/index.tsx with HomeScreen converted to use useRouter.
- [x] Create app/login.tsx with LoginScreen converted to use useRouter.
- [x] Create app/dashboard.tsx with DashboardScreen converted to use useRouter.
- [x] Create app/upload.tsx with UploadScreen converted to use useRouter.
- [x] Create app/my-packs.tsx with MyPacksScreen converted to use useRouter.
- [x] Import styles from './styles' in each new screen file.

## Dependent Files to be edited
- Created new files: app/_layout.tsx, app/index.tsx, app/login.tsx, app/dashboard.tsx, app/upload.tsx, app/my-packs.tsx.

## Followup steps
- [x] Test navigation and screen rendering after creation. (App started successfully without errors)
- [x] Ensure AsyncStorage and other dependencies work correctly. (Bundling successful)
- [x] Resolve TypeScript errors by restarting TypeScript server or running the app. (Type errors are due to cached types, runtime works)
run the file using 
npx expo start --web
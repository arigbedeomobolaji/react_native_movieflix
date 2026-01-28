// A. GENERAL SETUP

// Use expo it's also recommended by react-native
// step 1 create a new folder and cd into it
// step 2 run ====> npx create-expo-app@latest ./
// step 3 run ====> npx expo start
// step 4 reset the project to it bare minimum ==> npm run reset-project then reply No

// B. STYLING SETUP - using NativeWind
//
/*  
Step 1 run ===> npm  install nativewind taimwindcss react-native-reanimated react-native-safe-area-context
step 2 run ==> npx tailwindcss init <==== generates tailwind configuration file
step 3 modify the tailwind.config.js content and preset properties
step 4 create a new file in the app directory and call it globals.css then add the threee things
step 5 create a new file in the root directory called BABEL.CONFIG.JS and modify it
step 6 modify metro,config.js by adding withNativeWind
step 7 import globals.css to the root file in RootLayout
step 8 in the root of your project create nativewind-env.d.ts and edit it too with
/// <reference types="nativewind/types" />
step 9 ensure in metro.comfig.js the input points to the right globals.css path
step 10 restart the system by pressing ctrl + C
*/

/* 
Learn to define custom themes in your configuration files

*/

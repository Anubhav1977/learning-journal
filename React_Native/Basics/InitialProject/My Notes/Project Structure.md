![img.png](../img.png)

* ## android/ - Native Android Project

**What is this  :**

* A Real android project
* Written in kotlin/ Java
* This is NOT abstraction - It's native Android

**Why use this :**

* Permissions : camera, storage, background sync
* Native Modules
* Debugging Android - only issues
* App Signing & play store builds

* ## ios/ - Native iOS Project

**What is this  :**

* A Real Xcode project
* Written in Swift/ Objective-C
* Managed via CocoaPods

**Why use this :**

* Similar to Android..


* ## App.tsx - Your Root Component (IMPORTANT)

```sh
function App(): JSX.Element {
  return (
    <View>
      <Text>Hello World</Text>
    </View>
  );
}
````

**What is this  :**

* React Root Component
* Entry point of your UI tree

**What should live here**

* Providers (navigation, query, theme)
* NOTHING else


* ## index.js - App Entry Point (DO NOT TOUCH MUCH)

```sh
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
````

**What is this  :**

* Registers your app with native code
* Bridges JS ↔ Native

**Rule**

* ❌ Do not put logic here
* ❌ Do not modify unless you know exactly why


* ## package.json — Dependency Truth Source

```sh
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
````

**What it controls  :**

* React Native Version
* All libraries
* Scripts

**We will touch this :**

* Adding libraries
* Checking peer deps
* Running Scripts


* ## tsconfig.json — TypeScript Discipline (CRITICAL)

```sh
"compilerOptions": {
    "types": [
      "jest"
    ],
    "strict": true
  },
````

**This Controls  :**

* Strictness
* Type safety
* Long-term sanity


* ## babel.config.js — JavaScript Compiler

**Used for**

* JSX
* Modern JS features
* libraries like Reanimated


* ## metro.config.js — Bundler Configuration

**Metro = RN's bundler (like webpack/ Vite for web)**

**We'll touch this when:**

* using SVGs
* monorepos
* custom asset handling


* ## app.json — App Metadata

````shell
{
  "name": "MyApp",
  "displayName": "My App"
}
````

**Used by:**

* Android
* iOS
* App Registry


* ## .watchmanconfig

* File watcher config (Mac / Linux)
* Ignore unless you hit watcher issues.


* ## src/ — YOU Create This (Important)

**By default, RN CLI does NOT Enforce architecture**

### We should create this, to bring discipline

````shell
src/
 ├── app/
 ├── navigation/
 ├── features/
 ├── services/
 ├── database/
 ├── hooks/
 ├── utils/
 └── types/
````

* This is where your real app lives.
* Everything outside src/ is infrastructure.















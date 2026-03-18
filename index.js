import { registerRootComponent } from 'expo';
import App from './App'; // Or wherever your main App component is

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in the Expo Go app or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
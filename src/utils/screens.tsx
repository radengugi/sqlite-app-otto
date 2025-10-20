import SplashScreen from '../screens/SplashScreen';
import ListScreen from '../screens/ListScreen';
import FormScreen from '../screens/FormScreen';
import pathnames from './pathnames';

interface IScreen {
  name: string;
  component: any;
}

const screen: IScreen[] = [
  {name: pathnames.SPLASH_SCREEN, component: SplashScreen},
  {name: pathnames.LIST_SCREEN, component: ListScreen},
  {name: pathnames.FORM_SCREEN, component: FormScreen},
];

export default screen;
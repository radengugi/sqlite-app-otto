import React from 'react';
import {StackActions} from '@react-navigation/native';

export const navigationRef = React.createRef<any>();

export function navigate(name: string, params?: any) {
  navigationRef.current?.navigate(name, params);
}

export function setParams(props: object) {
  navigationRef.current?.setParams(props);
}

export function reload() {
  const currentRoute = navigationRef.current?.getCurrentRoute().name;
  navigationRef.current?.dispatch(StackActions.replace(currentRoute));
}

export function pushToPage(name: string, params?: object): void {
  navigationRef.current?.dispatch(StackActions.push(name, params));
}

export function replace(name: string, params?: any) {
  navigationRef.current?.dispatch(StackActions.replace(name, params));
}

export function popToTop() {
  navigationRef.current?.dispatch(StackActions.popToTop());
}

export function pop(number = 1) {
  navigationRef.current?.dispatch(StackActions.pop(number));
}

export function goBack() {
  if (navigationRef.current?.canGoBack()) {
    navigationRef.current?.goBack();
  }
}

export function setRoot(routeName: string, params = {}) {
  navigationRef.current?.reset({
    index: 0,
    routes: [
      {
        name: routeName,
        params,
      },
    ],
  });
}

export function getCurrentRoute() {
  const currentRoute = navigationRef.current?.getCurrentRoute();
  return currentRoute?.name;
}

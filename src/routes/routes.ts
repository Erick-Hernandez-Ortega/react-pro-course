import { JSX, lazy, LazyExoticComponent } from "react";
// import { LazyPage1, LazyPage2, LazyPage3 } from "../01-lazyload/pages";

type JSXComponent = () => JSX.Element;

export interface Route {
  to: string;
  path: string;
  Component: JSXComponent | LazyExoticComponent<JSXComponent>;
  name: string;
}

// Load components in lazy load
const lazy1 = lazy(() => import(/* webpackChunkName "Lazy1" */ "../01-lazyload/pages/LazyPage1"));
const lazy2 = lazy(() => import(/* webpackChunkName "Lazy2" */ "../01-lazyload/pages/LazyPage2"));
const lazy3 = lazy(() => import(/* webpackChunkName "Lazy3" */ "../01-lazyload/pages/LazyPage3"));

export const routes: Route[] = [
  {
    to: "/lazy1",
    path: "lazy1",
    Component: lazy1,
    name: "Lazy-1",
  },
  {
    to: "/lazy2",
    path: "lazy2",
    Component: lazy2,
    name: "Lazy-2",
  },
  {
    to: "/lazy3",
    path: "lazy3",
    Component: lazy3,
    name: "Lazy-3",
  },
];

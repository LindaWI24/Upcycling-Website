import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { Gallery } from "./components/Gallery";
import { GalleryCategory } from "./components/GalleryCategory";
import { Contact } from "./components/Contact";
import { Impressum } from "./components/Impressum";
import { Privacy } from "./components/Privacy";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "galerie", Component: Gallery },
      { path: "galerie/:category", Component: GalleryCategory },
      { path: "kontakt", Component: Contact },
      { path: "impressum", Component: Impressum },
      { path: "datenschutz", Component: Privacy },
      { path: "*", Component: NotFound },
    ],
  },
]);

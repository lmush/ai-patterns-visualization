import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { AgentContact } from "./components/AgentContact";
import { AftercareBrief } from "./components/AftercareBrief";
import { Medications } from "./components/Medications";
import { ImageUpload } from "./components/ImageUpload";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "agent", Component: AgentContact },
      { path: "aftercare", Component: AftercareBrief },
      { path: "medications", Component: Medications },
      { path: "images", Component: ImageUpload },
    ],
  },
]);

import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { HomePage } from "@/pages/HomePage";
import { NotFound } from "@/pages/NotFound";

const PianoPage = lazy(() =>
  import("@/pages/PianoPage").then((module) => ({ default: module.PianoPage }))
);

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage />} />
        <Route
          path="piano"
          element={
            <Suspense fallback={<div className="piano-app" />}>
              <PianoPage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

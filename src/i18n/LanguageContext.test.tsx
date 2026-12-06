import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { LanguageProvider, useLang } from "./LanguageContext";
function Probe() {
  const { switchLang } = useLang();
  const location = useLocation();
  return <><button onClick={switchLang}>switch</button><output data-testid="location">{location.pathname}{location.search}{location.hash}</output></>;
}
it("preserves the case, query and anchor when changing languages in both directions", () => {
  render(<MemoryRouter initialEntries={["/projects/zondamov?ref=portfolio#results"]}><LanguageProvider><Probe /></LanguageProvider></MemoryRouter>);
  fireEvent.click(screen.getByText("switch"));
  expect(screen.getByTestId("location").textContent).toBe("/es/projects/zondamov?ref=portfolio#results");
  fireEvent.click(screen.getByText("switch"));
  expect(screen.getByTestId("location").textContent).toBe("/projects/zondamov?ref=portfolio#results");
});

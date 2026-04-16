import { Outlet } from "react-router";
import { Header } from "./Header";
import { ThemeProvider } from "./ThemeProvider";

export function Root() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <Outlet />
        </main>
      </div>
    </ThemeProvider>
  );
}
import Head from "next/head";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Moon, Sun } from "lucide-react";

export default function Home() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <Head>
        <title>connector-ui</title>
        <meta name="description" content="Built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-background text-foreground">
        {/* Theme Toggle Button */}
        <div className="fixed top-4 right-4">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Hero Section */}
        <div className="container mx-auto px-4 py-20">
          <div className="flex flex-col items-center justify-center text-center space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                connector-ui
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl">
              A modern Next.js application with TypeScript, Tailwind CSS, and shadcn/ui
            </p>

            <div className="flex gap-4">
              <Button size="lg">Get Started</Button>
              <Button size="lg" variant="outline">Learn More</Button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

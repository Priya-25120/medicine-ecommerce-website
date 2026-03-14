import { AuthProvider } from "./auth.tsx";
import { ThemeProvider } from "./theme.tsx";
import { CartProvider } from "./cart.tsx";
import { Toaster } from "../ui/sonner.tsx";
import { TooltipProvider } from "../ui/tooltip.tsx";

export function DefaultProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <ThemeProvider>
            <Toaster />
            {children}
          </ThemeProvider>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  );
}

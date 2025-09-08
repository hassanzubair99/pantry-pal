import { ShoppingBasket } from 'lucide-react';

export function Header() {
  return (
    <header className="mb-8">
      <div className="flex items-center gap-3">
        <ShoppingBasket className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-bold font-headline tracking-tight text-foreground">
          PantryPal
        </h1>
      </div>
      <p className="mt-2 text-muted-foreground">
        Your smart grocery list manager. Add items and get recipe ideas!
      </p>
    </header>
  );
}

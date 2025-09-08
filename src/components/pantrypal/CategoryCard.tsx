import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import type { Item } from '@/app/page';

interface CategoryCardProps {
  categoryName: string;
  items: Item[];
  icon: React.ReactNode;
  onRemoveItem: (category: string, itemId: string) => void;
}

export function CategoryCard({ categoryName, items, icon, onRemoveItem }: CategoryCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                {icon}
                <CardTitle>{categoryName}</CardTitle>
            </div>
            <CardDescription>{items.length} items</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        {items.length > 0 ? (
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between rounded-md bg-secondary/50 p-2 pr-1 animate-in fade-in-20">
                <span className="text-secondary-foreground font-medium">{item.name}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground shrink-0 hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => onRemoveItem(categoryName, item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">No items yet.</p>
        )}
      </CardContent>
    </Card>
  );
}

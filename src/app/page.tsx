'use client';

import { useState, useMemo } from 'react';
import { Apple, Carrot, Milk, Wheat, Package, ShoppingBasket, Download } from 'lucide-react';

import { Header } from '@/components/pantrypal/Header';
import { AddItemForm } from '@/components/pantrypal/AddItemForm';
import { CategoryCard } from '@/components/pantrypal/CategoryCard';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

export type Item = { id: string; name: string };
export type Categories = { [key: string]: Item[] };

const CATEGORIES_CONFIG: { [key: string]: { icon: React.ReactNode; keywords: string[] } } = {
  Fruits: { 
    icon: <Apple className="h-6 w-6 text-primary" />,
    keywords: ['apple', 'banana', 'orange', 'strawberry', 'grape', 'blueberry', 'raspberry', 'mango', 'peach', 'avocado', 'lemon', 'lime'] 
  },
  Vegetables: { 
    icon: <Carrot className="h-6 w-6 text-primary" />,
    keywords: ['carrot', 'broccoli', 'spinach', 'potato', 'tomato', 'onion', 'lettuce', 'cucumber', 'pepper', 'garlic', 'celery']
  },
  Dairy: {
    icon: <Milk className="h-6 w-6 text-primary" />,
    keywords: ['milk', 'cheese', 'yogurt', 'butter', 'cream']
  },
  Grains: {
    icon: <Wheat className="h-6 w-6 text-primary" />,
    keywords: ['bread', 'rice', 'pasta', 'oats', 'cereal', 'flour', 'quinoa']
  },
  Others: {
    icon: <Package className="h-6 w-6 text-primary" />,
    keywords: ['chicken', 'beef', 'pork', 'fish', 'egg', 'tofu', 'beans', 'nuts']
  },
};

const getCategory = (item: string): string => {
  const lowercasedItem = item.toLowerCase();
  for (const category in CATEGORIES_CONFIG) {
    if (CATEGORIES_CONFIG[category].keywords.some(keyword => lowercasedItem.includes(keyword))) {
      return category;
    }
  }
  return 'Others';
};

export default function Home() {
  const [items, setItems] = useState<Categories>({
    Fruits: [],
    Vegetables: [],
    Dairy: [],
    Grains: [],
    Others: [],
  });

  const handleAddItem = (itemName: string) => {
    const category = getCategory(itemName);
    const newItem: Item = { id: crypto.randomUUID(), name: itemName };

    setItems((prevItems) => ({
      ...prevItems,
      [category]: [...prevItems[category], newItem],
    }));
  };

  const handleRemoveItem = (category: string, itemId: string) => {
    setItems((prevItems) => ({
      ...prevItems,
      [category]: prevItems[category].filter((item) => item.id !== itemId),
    }));
  };
  
  const handleDownload = () => {
    let textContent = "My Grocery List\n\n";

    Object.entries(items).forEach(([category, categoryItems]) => {
      if (categoryItems.length > 0) {
        textContent += `--- ${category} ---\n`;
        categoryItems.forEach(item => {
          textContent += `- ${item.name}\n`;
        });
        textContent += "\n";
      }
    });

    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'grocery-list.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const hasItems = useMemo(() => Object.values(items).some(category => category.length > 0), [items]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto max-w-7xl p-4 md:p-8">
        <div className="printable-content">
          <Header />

          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 non-printable">
            <AddItemForm onAddItem={handleAddItem} />
            {hasItems && (
              <Button onClick={handleDownload} variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download List
              </Button>
            )}
          </div>
          
          <Separator className="mb-8 non-printable" />

          {hasItems ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {Object.entries(CATEGORIES_CONFIG).map(([categoryName, { icon }]) => {
                if (items[categoryName].length > 0) {
                  return (
                    <CategoryCard
                      key={categoryName}
                      categoryName={categoryName}
                      items={items[categoryName]}
                      icon={icon}
                      onRemoveItem={handleRemoveItem}
                    />
                  );
                }
                return null;
              })}
            </div>
          ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-lg non-printable">
              <ShoppingBasket className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">Your grocery list is empty</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Add items using the form above to get started.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

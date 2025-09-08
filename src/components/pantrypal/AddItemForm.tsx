'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';

interface AddItemFormProps {
  onAddItem: (itemName: string) => void;
}

export function AddItemForm({ onAddItem }: AddItemFormProps) {
  const [newItem, setNewItem] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItem.trim()) {
      onAddItem(newItem.trim());
      setNewItem('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm items-center space-x-2">
      <Input
        type="text"
        placeholder="e.g., Apples, Milk, Bread"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        aria-label="Add a new grocery item"
      />
      <Button type="submit" size="icon" aria-label="Add item">
        <Plus className="h-4 w-4" />
      </Button>
    </form>
  );
}

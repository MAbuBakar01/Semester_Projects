import React from 'react';
import { useInventory } from '@/contexts/InventoryContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, History } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export function DeletedHistory() {
  const { deletedHistory } = useInventory();

  return (
    <Card className="h-full border-none shadow-lg bg-gradient-to-br from-card to-muted/20">
      <CardHeader>
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-xl">
            <History className="h-5 w-5 text-muted-foreground" />
            Deleted History
          </CardTitle>
          <CardDescription>
            Linked List of removed items
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          {deletedHistory.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-8">
              <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-3">
                <Trash2 className="h-6 w-6 opacity-20" />
              </div>
              <p>No deletion history</p>
            </div>
          ) : (
            <div className="relative border-l-2 border-muted ml-3 space-y-6 py-2">
              {deletedHistory.map((item, index) => (
                <div key={`${item.id}-${index}`} className="relative pl-6 group">
                  <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-background bg-muted-foreground group-hover:bg-destructive transition-colors" />
                  <div className="flex flex-col gap-1">
                    <span className="font-medium line-through text-muted-foreground group-hover:text-foreground transition-colors">
                      {item.name}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{item.category}</span>
                      <span>•</span>
                      <span>{formatDistanceToNow(new Date(item.deletedAt), { addSuffix: true })}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

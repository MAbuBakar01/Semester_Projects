import React from 'react';
import { useInventory } from '@/contexts/InventoryContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function RestockQueue() {
  const { restockQueue, restockItem } = useInventory();

  return (
    <Card className="h-full border-none shadow-lg bg-gradient-to-br from-card to-muted/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-xl">
              <AlertTriangle className="h-5 w-5 text-[oklch(0.75_0.15_60)]" />
              Restock Queue
            </CardTitle>
            <CardDescription>
              FIFO Queue for low stock items
            </CardDescription>
          </div>
          <Badge variant="secondary" className="text-lg px-3 py-1">
            {restockQueue.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col h-[300px]">
          <ScrollArea className="flex-1 pr-4">
            {restockQueue.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-8">
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-3">
                  <RefreshCw className="h-6 w-6 opacity-20" />
                </div>
                <p>All stocked up!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {restockQueue.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-background border shadow-sm relative overflow-hidden group"
                  >
                    {index === 0 && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[oklch(0.75_0.15_60)]" />
                    )}
                    <div className="flex flex-col gap-1 ml-2">
                      <span className="font-semibold">{item.name}</span>
                      <span className="text-xs text-muted-foreground">
                        Qty: {item.quantity} / Min: {item.threshold}
                      </span>
                    </div>
                    <Badge variant="outline" className="ml-auto">
                      #{index + 1}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
          
          <div className="mt-4 pt-4 border-t">
            <Button 
              onClick={restockItem} 
              disabled={restockQueue.length === 0}
              className="w-full gap-2 bg-[oklch(0.45_0.15_260)] hover:bg-[oklch(0.40_0.15_260)]"
            >
              <RefreshCw className="h-4 w-4" />
              Restock Next Item
            </Button>
            <p className="text-xs text-center text-muted-foreground mt-2">
              Dequeues first item and adds +10 qty
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

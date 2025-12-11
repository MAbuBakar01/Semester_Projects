import React from 'react';
import { useInventory } from '@/contexts/InventoryContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, AlertTriangle, DollarSign, Layers } from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from 'recharts';

export function Dashboard() {
  const { items, restockQueue, deletedHistory } = useInventory();

  // Calculate stats
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalValue = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const lowStockCount = items.filter(item => item.quantity < item.threshold).length;
  const categories = new Set(items.map(item => item.category)).size;

  // Prepare chart data - Items by Category
  const categoryData = items.reduce((acc, item) => {
    const existing = acc.find(d => d.name === item.category);
    if (existing) {
      existing.value += item.quantity;
    } else {
      acc.push({ name: item.category, value: item.quantity });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  // Sort by value for better visualization
  categoryData.sort((a, b) => b.value - a.value);

  const stats = [
    {
      title: "Total Items",
      value: totalItems,
      icon: Package,
      color: "text-[oklch(0.65_0.18_150)]", // Green
      bg: "bg-[oklch(0.65_0.18_150)]/10"
    },
    {
      title: "Total Value",
      value: `$${totalValue.toFixed(2)}`,
      icon: DollarSign,
      color: "text-[oklch(0.55_0.15_220)]", // Blue
      bg: "bg-[oklch(0.55_0.15_220)]/10"
    },
    {
      title: "Low Stock",
      value: lowStockCount,
      icon: AlertTriangle,
      color: "text-[oklch(0.75_0.15_60)]", // Orange
      bg: "bg-[oklch(0.75_0.15_60)]/10"
    },
    {
      title: "Categories",
      value: categories,
      icon: Layers,
      color: "text-[oklch(0.60_0.20_280)]", // Purple
      bg: "bg-[oklch(0.60_0.20_280)]/10"
    }
  ];

  const COLORS = [
    'oklch(0.65 0.18 150)',
    'oklch(0.55 0.15 220)',
    'oklch(0.75 0.15 60)',
    'oklch(0.60 0.20 280)',
    'oklch(0.85 0.10 90)',
    'oklch(0.45 0.15 260)',
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-full ${stat.bg}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-sm">
          <CardHeader>
            <CardTitle>Inventory by Category</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData}>
                    <XAxis 
                      dataKey="name" 
                      stroke="#888888" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="#888888" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `${value}`} 
                    />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{ 
                        backgroundColor: 'var(--card)', 
                        borderRadius: '8px', 
                        border: 'none', 
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                      }}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  No data available
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3 border-none shadow-sm bg-[oklch(0.45_0.15_260)] text-white">
          <CardHeader>
            <CardTitle className="text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/10 backdrop-blur-sm">
                <h4 className="font-semibold mb-1">Restock Queue</h4>
                <p className="text-sm text-white/80 mb-3">
                  {restockQueue.length} items need attention
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white/10 backdrop-blur-sm">
                <h4 className="font-semibold mb-1">Deleted Items</h4>
                <p className="text-sm text-white/80 mb-3">
                  {deletedHistory.length} items in history
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

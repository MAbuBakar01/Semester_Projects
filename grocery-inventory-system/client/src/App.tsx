import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import { InventoryProvider } from "@/contexts/InventoryContext";
import { Layout } from "@/components/Layout";
import { Dashboard } from "@/components/Dashboard";
import { InventoryTable } from "@/components/InventoryTable";
import { RestockQueue } from "@/components/RestockQueue";
import { DeletedHistory } from "@/components/DeletedHistory";
import { AddItemForm } from "@/components/AddItemForm";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import NotFound from "@/pages/NotFound";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
              <AddItemForm />
            </div>
            <Dashboard />
          </div>
        </Route>
        
        <Route path="/inventory">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold tracking-tight">Inventory Management</h2>
              <AddItemForm />
            </div>
            <InventoryTable />
          </div>
        </Route>
        
        <Route path="/restock">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold tracking-tight">Restock Queue</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <RestockQueue />
              <div className="bg-muted/30 rounded-xl p-6 flex items-center justify-center border-2 border-dashed border-muted">
                <div className="text-center space-y-2 max-w-sm">
                  <h3 className="font-semibold text-lg">How it works</h3>
                  <p className="text-muted-foreground">
                    Items are automatically added here when their quantity drops below the threshold.
                    Use the "Restock Next Item" button to process the queue in FIFO order.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Route>
        
        <Route path="/history">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold tracking-tight">Deleted History</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <DeletedHistory />
              <div className="bg-muted/30 rounded-xl p-6 flex items-center justify-center border-2 border-dashed border-muted">
                <div className="text-center space-y-2 max-w-sm">
                  <h3 className="font-semibold text-lg">Data Structure</h3>
                  <p className="text-muted-foreground">
                    Deleted items are stored in a Linked List structure, allowing for efficient
                    insertion at the head (O(1)) to keep a history of removed inventory.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <InventoryProvider>
            <Router />
            <Toaster />
          </InventoryProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

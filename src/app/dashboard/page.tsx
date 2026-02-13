
import { Navigation } from "@/components/Navigation";
import { OverviewCards } from "@/components/dashboard/OverviewCards";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { SpendingNudgeWidget } from "@/components/dashboard/SpendingNudgeWidget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 p-8 space-y-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">Overview</h1>
            <p className="text-muted-foreground">Welcome back, Aditya. Here's your financial pulse.</p>
          </div>
          <div className="flex items-center gap-4">
            <Button className="bg-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" />
              New Goal
            </Button>
          </div>
        </div>

        <OverviewCards />

        <div className="grid gap-6 md:grid-cols-7">
          <Card className="md:col-span-4">
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>You had 12 transactions this week.</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentTransactions />
            </CardContent>
          </Card>
          
          <div className="md:col-span-3 space-y-6">
            <SpendingNudgeWidget />
            
            <Card>
              <CardHeader>
                <CardTitle>Spending Goals</CardTitle>
                <CardDescription>How you're doing against your limits.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Food Delivery</span>
                    <span>₹570 / ₹2000</span>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '28.5%' }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Shopping</span>
                    <span>₹2500 / ₹5000</span>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-accent" style={{ width: '50%' }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Entertainment</span>
                    <span>₹999 / ₹1500</span>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-destructive" style={{ width: '66.6%' }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}


import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const CLUSTER_DATA = [
  { name: 'Students', effectiveness: 78, savings: 4500, users: 1200 },
  { name: 'Working Pros', effectiveness: 62, savings: 12000, users: 850 },
  { name: 'Freelancers', effectiveness: 45, savings: 3200, users: 400 },
];

const RULE_EFFECTIVENESS = [
  { name: 'Food Limit', effectiveness: 85 },
  { name: 'Late Night Lock', effectiveness: 92 },
  { name: 'Subscription Cap', effectiveness: 40 },
  { name: 'Daily Budget', effectiveness: 75 },
];

const COLORS = ['#33691E', '#FFB300', '#1B5E20', '#F9A825'];

export default function AdminPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 p-8 space-y-8 max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Admin Dashboard</h1>
          <p className="text-muted-foreground">Anonymized behavior clustering and nudge effectiveness metrics.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-sm font-medium">Total Active Users</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">2,450</div>
              <p className="text-xs text-muted-foreground">+12% from last week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-sm font-medium">Nudge Conversion Rate</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">68.4%</div>
              <p className="text-xs text-muted-foreground">Spends blocked/redirected</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-sm font-medium">Total Wealth Created</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">₹24,50,000</div>
              <p className="text-xs text-muted-foreground">Aggregate micro-investments</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-sm font-medium">Active Rules/User</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">4.2</div>
              <p className="text-xs text-muted-foreground">Average rules configured</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Nudge Effectiveness by Rule Type</CardTitle>
              <CardDescription>Percentage of transactions blocked or modified by the nudge.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={RULE_EFFECTIVENESS}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                  <YAxis axisLine={false} tickLine={false} fontSize={12} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="effectiveness" fill="#33691E" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>User Cluster Insights</CardTitle>
              <CardDescription>Behavioral metrics segmented by user demographics.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cluster</TableHead>
                    <TableHead>Users</TableHead>
                    <TableHead>Effectiveness</TableHead>
                    <TableHead className="text-right">Avg Savings (₹)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {CLUSTER_DATA.map((row) => (
                    <TableRow key={row.name}>
                      <TableCell className="font-medium">{row.name}</TableCell>
                      <TableCell>{row.users}</TableCell>
                      <TableCell>
                        <Badge variant={row.effectiveness > 70 ? "default" : "outline"} className={row.effectiveness > 70 ? "bg-primary" : ""}>
                          {row.effectiveness}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">{row.savings}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

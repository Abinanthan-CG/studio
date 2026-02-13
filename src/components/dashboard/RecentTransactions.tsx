
"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MOCK_TRANSACTIONS } from "@/lib/mock-data";
import { format } from "date-fns";

export function RecentTransactions() {
  return (
    <div className="space-y-8">
      {MOCK_TRANSACTIONS.map((tx) => (
        <div key={tx.id} className="flex items-center">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-primary/10 text-primary">
              {tx.merchant[0]}
            </AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{tx.merchant}</p>
            <p className="text-sm text-muted-foreground">
              {tx.category} • {format(new Date(tx.date), "MMM d, h:mm a")}
            </p>
          </div>
          <div className="ml-auto font-medium text-right">
            <div className={tx.status === 'blocked' ? 'text-destructive' : ''}>
              ₹{tx.amount.toFixed(2)}
            </div>
            <Badge variant={tx.status === 'completed' ? 'secondary' : 'outline'} className="text-[10px] h-4 mt-1">
              {tx.status}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  );
}

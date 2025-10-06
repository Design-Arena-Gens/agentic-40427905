"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RiskMitigation() {
  const [date, setDate] = React.useState<Date>();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Risk Mitigation</h1>
      <form className="space-y-6 max-w-lg">
        <div>
          <Label htmlFor="risk-id">Risk ID</Label>
          <Input id="risk-id" placeholder="Enter Risk ID" />
        </div>
        <div>
          <Label htmlFor="mitigation-plan">Mitigation Plan</Label>
          <Textarea id="mitigation-plan" placeholder="Describe the mitigation plan" />
        </div>
        <div>
          <Label htmlFor="owner">Owner</Label>
          <Input id="owner" placeholder="Assign an owner" />
        </div>
        <div>
          <Label htmlFor="due-date">Due Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
        <Button type="submit">Create Plan</Button>
      </form>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function RiskAssessment() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Risk Assessment</h1>
      <form className="space-y-6 max-w-lg">
        <div>
          <Label htmlFor="risk-id">Risk ID</Label>
          <Input id="risk-id" placeholder="Enter Risk ID" />
        </div>
        <div>
          <Label htmlFor="likelihood">Likelihood</Label>
          <Select>
            <SelectTrigger id="likelihood">
              <SelectValue placeholder="Select likelihood" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="impact">Impact</Label>
          <Select>
            <SelectTrigger id="impact">
              <SelectValue placeholder="Select impact" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="risk-score">Risk Score</Label>
          <Input id="risk-score" type="number" placeholder="Calculated Risk Score" disabled />
        </div>
        <Button type="submit">Assess Risk</Button>
      </form>
    </div>
  );
}

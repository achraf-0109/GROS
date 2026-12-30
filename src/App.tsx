import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Gros ERP</CardTitle>
          <CardDescription>
            Your business management platform.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Button>Get Started</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
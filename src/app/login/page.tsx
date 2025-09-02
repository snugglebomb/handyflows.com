import Button from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Form";

export default function LoginPage() {
  return (
    <main className="section px-4">
      <div className="max-w-md mx-auto card-glass glow-border p-6">
        <h1 className="text-2xl font-extrabold mb-1">Sign in</h1>
        <p className="text-gray-400 mb-4">Welcome back</p>
        <div className="space-y-3">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@company.com" autoComplete="email" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" autoComplete="current-password" />
          </div>
          <Button className="w-full mt-2">Continue</Button>
          <a href="/forgot-password" className="text-sm text-gray-400 hover:text-gray-200">Forgot password?</a>
        </div>
      </div>
    </main>
  );
}


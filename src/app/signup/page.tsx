import Button from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Form";

export default function SignupPage() {
  return (
    <main className="section px-4">
      <div className="max-w-md mx-auto card-glass glow-border p-6">
        <h1 className="text-2xl font-extrabold mb-1">Create account</h1>
        <p className="text-gray-400 mb-4">Start your free trial</p>
        <div className="space-y-3">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Jane Doe" autoComplete="name" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@company.com" autoComplete="email" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" autoComplete="new-password" />
          </div>
          <Button className="w-full mt-2">Create account</Button>
        </div>
      </div>
    </main>
  );
}


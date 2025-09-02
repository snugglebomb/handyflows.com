import Button from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Form";

export default function ForgotPasswordPage() {
  return (
    <main className="section px-4">
      <div className="max-w-md mx-auto card-glass glow-border p-6">
        <h1 className="text-2xl font-extrabold mb-1">Reset password</h1>
        <p className="text-gray-400 mb-4">We will email you a reset link</p>
        <div className="space-y-3">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@company.com" autoComplete="email" />
          </div>
          <Button className="w-full mt-2">Send reset link</Button>
        </div>
      </div>
    </main>
  );
}


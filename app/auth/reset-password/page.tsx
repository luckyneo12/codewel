import { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export const metadata: Metadata = {
  title: "Reset Password | CodeWel",
  description: "Reset your CodeWel account password",
}

export default function ResetPasswordPage({
  searchParams,
}: {
  searchParams: { token: string }
}) {
  const { token } = searchParams

  if (!token) {
    return (
      <div className="container flex h-screen w-screen flex-col items-center justify-center">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Invalid Token
            </h1>
            <p className="text-sm text-muted-foreground">
              The password reset link is invalid or has expired.
            </p>
          </div>
          <Button asChild>
            <Link href="/auth/forgot-password">
              Request a new reset link
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Reset your password
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter your new password below
          </p>
        </div>
        <div className="grid gap-6">
          <form>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="password">New Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  className="bg-background"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  className="bg-background"
                  required
                />
              </div>
              <input type="hidden" name="token" value={token} />
              <Button type="submit" className="mt-2">
                Reset Password
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

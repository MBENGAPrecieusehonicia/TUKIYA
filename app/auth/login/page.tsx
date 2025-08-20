import LoginForm from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-blue-900 to-purple-900">
      <div className="w-full max-w-md p-8">
        <LoginForm />
      </div>
    </div>
  )
}

import { RegisterForm } from "@/components/auth/RegisterForm";
import { signUp } from "@/lib/auth";
import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function RegisterPage() {
    const user = await getUser();
    if (user) {
        redirect("/dashboard");
    }

    async function handleRegister(email: string, password: string) {
        "use server";
        return await signUp(email, password);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full bg-white p-8 rounded-lg shadow">
                <h1 className="text-2xl font-bold text-center mb-6">InvoiceKilat</h1>
                <RegisterForm onSubmit={handleRegister} />
            </div>
        </div>
    );
}

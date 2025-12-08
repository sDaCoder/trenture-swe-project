"use client"

import Link from "next/link"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"
import { SubmitHandler, useForm } from "react-hook-form";
import axios from "axios"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { LoaderCircle } from "lucide-react"

interface LoginInputs {
    email: string;
    password: string;
}

const LoginForm = () => {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<LoginInputs>();

    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const loginFormSubmit: SubmitHandler<LoginInputs> = async (data: LoginInputs) => {
        setIsLoading(true);
        try {
            const res = await axios.post("/api/users/login", data);
            console.log(res.data)
            console.log("Form errors:", errors)
            reset()
            toast.success(res.data.message)
            // router.push("/plans")
            window.location.href = "/plans"
        } catch (error: any) {
            toast.error(error?.response?.data?.error)
            console.log(error)
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <Card className="w-full max-w-sm bg-transparent backdrop-blur-xl">
                <CardHeader>
                    <Link href="/" className="flex items-center gap-2 mx-auto mb-10 font-medium">
                        <div className="flex size-6 items-center justify-center rounded-md">
                            <img
                                src="/logo2.png"
                                alt="logo"
                                width={32}
                                height={32}
                                className="dark:invert-[1]"
                            />
                        </div>
                        <span>Trenture</span>
                    </Link>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(loginFormSubmit)}>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    required
                                    {...register("email")}
                                />
                            </Field>
                            <Field>
                                <div className="flex items-center">
                                    <FieldLabel htmlFor="password">Password</FieldLabel>
                                    <Link
                                        href="#"
                                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                    >
                                        Forgot your password?
                                    </Link>
                                </div>
                                <Input id="password" type="password" required {...register("password")} />
                            </Field>
                            <Field>
                                <Button type="submit">
                                    {isLoading && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                                    {isLoading ? "Logging in..." : "Login"}
                                </Button>
                                <FieldDescription className="text-center">
                                    Don&apos;t have an account? <Link href="/signup">Sign up</Link>
                                </FieldDescription>
                            </Field>
                        </FieldGroup>
                    </form>
                </CardContent>
            </Card>
        </>
    )
}

export default LoginForm

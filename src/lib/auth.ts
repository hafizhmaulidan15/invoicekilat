import { createClient } from "@/lib/supabase/server";

/**
 * Get current authenticated user
 */
export async function getUser() {
    const supabase = await createClient();
    const {
        data: { user },
        error,
    } = await supabase.auth.getUser();

    if (error) {
        return null;
    }

    return user;
}

/**
 * Sign in with email and password
 */
export async function signIn(email: string, password: string) {
    const supabase = await createClient();
    return await supabase.auth.signInWithPassword({
        email,
        password,
    });
}

/**
 * Sign up with email and password
 */
export async function signUp(email: string, password: string) {
    const supabase = await createClient();
    return await supabase.auth.signUp({
        email,
        password,
    });
}

/**
 * Sign out current user
 */
export async function signOut() {
    const supabase = await createClient();
    return await supabase.auth.signOut();
}

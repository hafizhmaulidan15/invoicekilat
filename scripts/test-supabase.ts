// Supabase Connection Test Script
// Run this after setting up .env.local to verify connection

import { config } from "dotenv";
import { createClient } from "@/lib/supabase/client";

// Load .env.local
config({ path: ".env.local" });

async function testSupabaseConnection() {
    console.log("🔍 Testing Supabase connection...\n");

    // Check env vars
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !key) {
        console.error("❌ Missing environment variables!");
        console.error("   NEXT_PUBLIC_SUPABASE_URL:", url ? "✓" : "✗");
        console.error("   NEXT_PUBLIC_SUPABASE_ANON_KEY:", key ? "✓" : "✗");
        console.error("\n💡 Make sure .env.local is configured correctly");
        return;
    }

    console.log("✅ Environment variables found");
    console.log("   URL:", url);
    console.log("   Key:", key.substring(0, 20) + "...\n");

    // Test connection
    try {
        const supabase = createClient();

        // Try to query profiles table
        const { data, error } = await supabase
            .from("profiles")
            .select("count")
            .limit(1);

        if (error) {
            console.error("❌ Connection failed:", error.message);
            console.error("\n💡 Possible issues:");
            console.error("   - Tables not created yet (run schema.sql)");
            console.error("   - Wrong credentials in .env.local");
            console.error("   - RLS policies blocking access");
            return;
        }

        console.log("✅ Successfully connected to Supabase!");
        console.log("✅ Tables are accessible\n");

        // Check tables
        const tables = ["profiles", "invoices", "invoice_items"];
        console.log("📊 Checking tables...");

        for (const table of tables) {
            const { count, error: countError } = await supabase
                .from(table)
                .select("*", { count: "exact", head: true });

            if (countError) {
                console.log(`   ❌ ${table}: ${countError.message}`);
            } else {
                console.log(`   ✅ ${table}: ${count} rows`);
            }
        }

        console.log("\n🎉 Supabase setup complete!");

    } catch (err) {
        console.error("❌ Unexpected error:", err);
    }
}

testSupabaseConnection();

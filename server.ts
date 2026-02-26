import express from "express";
import { createServer as createViteServer } from "vite";
import { createClient } from "@supabase/supabase-js";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || "";

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase credentials missing. Please set SUPABASE_URL and SUPABASE_ANON_KEY in your environment.");
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/menu", async (req, res) => {
    const { data, error } = await supabase.from("menu_items").select("*");
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  });

  app.post("/api/menu", async (req, res) => {
    const { name, description, price, image_url } = req.body;
    const { data, error } = await supabase.from("menu_items").insert([{ name, description, price, image_url }]).select();
    if (error) return res.status(500).json({ error: error.message });
    res.json({ id: data[0].id });
  });

  app.put("/api/menu/:id", async (req, res) => {
    const { id } = req.params;
    const { name, description, price, image_url } = req.body;
    const { error } = await supabase.from("menu_items").update({ name, description, price, image_url }).eq("id", id);
    if (error) return res.status(500).json({ error: error.message });
    res.json({ success: true });
  });

  app.delete("/api/menu/:id", async (req, res) => {
    const { id } = req.params;
    const { error } = await supabase.from("menu_items").delete().eq("id", id);
    if (error) return res.status(500).json({ error: error.message });
    res.json({ success: true });
  });

  app.post("/api/orders", async (req, res) => {
    const { customer_id, customer_name, customer_email, items, total_price } = req.body;
    const { data, error } = await supabase.from("orders").insert([{ 
      customer_id: customer_id || null, 
      customer_name, 
      customer_email, 
      items: JSON.stringify(items), 
      total_price 
    }]).select();
    if (error) return res.status(500).json({ error: error.message });
    res.json({ id: data[0].id });
  });

  app.get("/api/orders", async (req, res) => {
    const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    if (error) return res.status(500).json({ error: error.message });
    res.json(data.map((o: any) => ({ ...o, items: JSON.parse(o.items) })));
  });

  app.get("/api/orders/customer/:id", async (req, res) => {
    const { id } = req.params;
    const { data, error } = await supabase.from("orders").select("*").eq("customer_id", id).order("created_at", { ascending: false });
    if (error) return res.status(500).json({ error: error.message });
    res.json(data.map((o: any) => ({ ...o, items: JSON.parse(o.items) })));
  });

  app.post("/api/register", async (req, res) => {
    const { name, email, password } = req.body;
    const { data, error } = await supabase.from("customers").insert([{ name, email, password }]).select();
    if (error) {
      if (error.code === "23505") { // Unique constraint violation in Postgres
        return res.status(400).json({ error: "Email already registered" });
      }
      return res.status(500).json({ error: error.message });
    }
    res.json({ id: data[0].id, name, email });
  });

  app.post("/api/customer-login", async (req, res) => {
    const { email, password } = req.body;
    const { data, error } = await supabase.from("customers").select("id, name, email").eq("email", email).eq("password", password).single();
    if (error || !data) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json(data);
  });

  app.post("/api/login", async (req, res) => {
    const { username, password } = req.body;
    const { data, error } = await supabase.from("admins").select("*").eq("username", username).eq("password", password).single();
    if (error || !data) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json({ success: true, token: "mock-token-123" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve("dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

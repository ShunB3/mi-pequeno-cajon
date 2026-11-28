import { getSupabase } from "@/lib/supabase";

// Consultar los datos al abrir la página, sin dejarlos fijos en la compilación.
export const dynamic = "force-dynamic";

export default async function Page() {
  let title = "Mi pequeño cajón";
  let description = "Palabras, canciones y pequeños recuerdos.";

  const supabase = getSupabase();

  if (supabase) {
    const { data, error } = await supabase
      .from("site_settings")
      .select("title, description")
      .eq("id", 1)
      .single();

    if (error) {
      console.error("No se pudo leer la configuración:", error.message);
    } else if (data) {
      title = data.title;
      description = data.description;
    }
  }

  return (
    <main className="shell">
      <p className="eyebrow">
        UN RINCÓN PARA LAS COSAS QUE IMPORTAN
      </p>

      <span className="star" aria-hidden="true">✧</span>

      <h1>{title}</h1>

      <p className="intro">{description}</p>

      <div className="divider" aria-hidden="true">✦</div>

      <p className="footnote">
        Mi pequeño cajón ya tiene un lugar en internet.
      </p>
    </main>
  );
}
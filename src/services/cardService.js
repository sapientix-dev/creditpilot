import { supabase } from "../lib/supabase";

// Obtener todas las tarjetas del usuario
export async function getCards() {
  const { data, error } = await supabase
    .from("cards")
    .select("*")
    .order("created_at", { ascending: false });

  return { data, error };
}

// Crear una tarjeta
export async function createCard(card) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from("cards")
    .insert([
      {
        ...card,
        user_id: user.id,
      },
    ])
    .select();

  return { data, error };
}

// Actualizar una tarjeta
export async function updateCard(id, card) {
  const { data, error } = await supabase
    .from("cards")
    .update(card)
    .eq("id", id)
    .select();

  return { data, error };
}

// Eliminar una tarjeta
export async function deleteCard(id) {
  const { error } = await supabase
    .from("cards")
    .delete()
    .eq("id", id);

  return { error };
}
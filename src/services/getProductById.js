import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase.js";

export async function getProductById(productId) {
  const snap = await getDoc(doc(db, "productos", productId));

  if (!snap.exists()) {
    throw new Error(`Producto con id ${productId} no encontrado`);
  }

  return { id: snap.id, ...snap.data() };
}
